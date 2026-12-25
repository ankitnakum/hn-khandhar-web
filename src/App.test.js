import { validate } from './api';

const good = { name: 'A', phone: '+91 98765 43210', email: 'a@b.co', message: 'Hi' };

test('validates enquiry fields', () => {
  expect(validate(good)).toBe('');
  expect(validate({ ...good, name: '   ' })).toMatch(/name/i);
  expect(validate({ ...good, phone: '123' })).toMatch(/phone/i);
  expect(validate({ ...good, email: 'x' })).toMatch(/email/i);
  expect(validate({ ...good, message: '' })).toMatch(/message/i);
});
