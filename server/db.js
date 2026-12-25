const { MongoClient, ObjectId } = require('mongodb');

const DEFAULT_DB_NAME = 'hn_khandhar';
const COLLECTION_NAME = 'enquiries';
const STATUSES = ['new', 'contacted', 'closed'];

const ENQUIRY_VALIDATOR = {
  $jsonSchema: {
    bsonType: 'object',
    required: ['name', 'email', 'phone', 'service', 'message', 'status', 'created_at'],
    properties: {
      name: { bsonType: 'string', minLength: 1, maxLength: 100 },
      email: { bsonType: 'string', minLength: 3, maxLength: 150 },
      phone: { bsonType: 'string', minLength: 7, maxLength: 20 },
      service: { bsonType: 'string', minLength: 1, maxLength: 50 },
      message: { bsonType: 'string', minLength: 1, maxLength: 2000 },
      status: { enum: STATUSES },
      created_at: { bsonType: 'date' },
      legacy_sqlite_id: { bsonType: ['int', 'long', 'null'] },
    },
  },
};

const formatUtcTimestamp = (value) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().replace('T', ' ').slice(0, 19);
};

const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const serialize = (doc) => {
  if (!doc) return null;
  return {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    phone: doc.phone,
    service: doc.service,
    message: doc.message,
    status: doc.status,
    created_at: formatUtcTimestamp(doc.created_at),
  };
};

const isValidObjectId = (raw) => {
  if (typeof raw !== 'string' || !/^[a-f0-9]{24}$/i.test(raw)) return false;
  return ObjectId.isValid(raw);
};

async function ensureCollectionAndIndexes(db) {
  const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();
  if (!existing.length) {
    try {
      await db.createCollection(COLLECTION_NAME, {
        validator: ENQUIRY_VALIDATOR,
        validationLevel: 'moderate',
      });
    } catch (err) {
      // Ignore race condition if another process created the collection first
      if (err.codeName !== 'NamespaceExists') throw err;
    }
  }

  const collection = db.collection(COLLECTION_NAME);
  await collection.createIndex({ created_at: -1 });
  await collection.createIndex({ status: 1, created_at: -1 });
  await collection.createIndex({ service: 1 });
  await collection.createIndex(
    { legacy_sqlite_id: 1 },
    { unique: true, sparse: true }
  );
  return collection;
}

async function createMongoStore({ uri, dbName = DEFAULT_DB_NAME }) {
  if (!uri || typeof uri !== 'string') {
    throw new Error('MONGODB_URI is required');
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10,
  });

  await client.connect();
  const db = client.db(dbName);
  await db.command({ ping: 1 });
  const collection = await ensureCollectionAndIndexes(db);

  return {
    client,
    db,
    collection,
    isValidId: isValidObjectId,

    async ping() {
      await db.command({ ping: 1 });
    },

    async create(v) {
      const doc = {
        name: v.name,
        email: v.email,
        phone: v.phone,
        service: v.service,
        message: v.message,
        status: 'new',
        created_at: new Date(),
      };
      const result = await collection.insertOne(doc);
      return result.insertedId.toString();
    },

    async stats() {
      const [statusRows, serviceRows] = await Promise.all([
        collection
          .aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }])
          .toArray(),
        collection
          .aggregate([
            { $group: { _id: '$service', count: { $sum: 1 } } },
            { $sort: { count: -1, _id: 1 } },
          ])
          .toArray(),
      ]);

      const summary = { total: 0, new: 0, contacted: 0, closed: 0 };
      for (const row of statusRows) {
        if (STATUSES.includes(row._id)) summary[row._id] = Number(row.count);
        summary.total += Number(row.count);
      }

      const byService = serviceRows.map((r) => ({
        service: r._id || 'General',
        count: Number(r.count),
      }));

      return { ...summary, byService };
    },

    async list({ status, service, q } = {}) {
      const filter = {};
      if (status && STATUSES.includes(String(status))) {
        filter.status = String(status);
      }
      if (service && typeof service === 'string' && service.trim()) {
        filter.service = service.trim();
      }
      if (q && typeof q === 'string' && q.trim()) {
        const rx = new RegExp(escapeRegex(q.trim()), 'i');
        filter.$or = [
          { name: rx },
          { email: rx },
          { phone: rx },
          { service: rx },
          { message: rx },
        ];
      }

      const docs = await collection
        .find(filter)
        .sort({ created_at: -1, _id: -1 })
        .toArray();
      return docs.map(serialize);
    },

    async getById(id) {
      if (!isValidObjectId(id)) return null;
      const doc = await collection.findOne({ _id: new ObjectId(id) });
      return serialize(doc);
    },

    async updateById(id, v) {
      if (!isValidObjectId(id)) return null;
      const updated = await collection.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: v },
        { returnDocument: 'after' }
      );
      return serialize(updated);
    },

    async deleteById(id) {
      if (!isValidObjectId(id)) return false;
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      return result.deletedCount > 0;
    },

    async close() {
      await client.close();
    },
  };
}

module.exports = {
  DEFAULT_DB_NAME,
  COLLECTION_NAME,
  STATUSES,
  createMongoStore,
  ensureCollectionAndIndexes,
  isValidObjectId,
  formatUtcTimestamp,
  serialize,
};
