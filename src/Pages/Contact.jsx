import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api, validate } from "../api";

const SERVICE_OPTIONS = [
  "General",
  "Accounting",
  "Income Tax",
  "GST",
  "TDS & TCS",
  "PAN Card",
  "TAN Registration",
  "Home Loan",
];

function Contact() {
  return (
    <>
      <Bannerarea />
      <Contactgmap />
      <Contactpagearea />
    </>
  );
}

function Bannerarea() {
  return (
    <div className="banner-area bg-relative pd-bottom-80 banner-small-inner bg-light bg-cover text-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <p className="hn-eyebrow">Contact Information</p>
            <h1 className="hn-service-banner-title">
              Get Professional Accounting, GST &amp; Income Tax Support
            </h1>
            <p className="mt-3 hn-service-banner-desc">
              We provide trusted accounting work, GST registration, Income Tax
              return, PAN, TAN, TDS and financial consultancy services with
              professional guidance for businesses and individuals.
            </p>
            <div className="scroll-down top_image_bounce mt-4">
              <a href="#contact-page-area" aria-label="Scroll to contact form">
                <img src="/assets/img/icon/12.svg" alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Contactgmap() {
  return (
    <div className="contact-g-map">
      <iframe
        title="H.N. Khandhar Location"
        src="https://maps.google.com/maps?q=Hotel+Indraprasth,+Porbandar&ll=21.6389797,69.6068994&z=17&output=embed"
        width="100%"
        height="420"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

function validateFields(form) {
  const errs = {};
  if (!form.name.trim()) errs.name = "Please enter your name.";
  if (!/^\+?[0-9 -]{7,20}$/.test(form.phone.trim())) {
    errs.phone = "Please enter a valid phone number (7–20 digits).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errs.email = "Please enter a valid email address.";
  }
  if (!form.message.trim()) errs.message = "Please enter your message.";
  return errs;
}

function Contactpagearea() {
  const [searchParams] = useSearchParams();
  const initialService = SERVICE_OPTIONS.includes(searchParams.get("service"))
    ? searchParams.get("service")
    : "General";

  const empty = { name: "", phone: "", email: "", service: initialService, message: "" };
  const [form, setForm] = useState(empty);
  const [fieldErrors, setFieldErrors] = useState({});
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const param = searchParams.get("service");
    if (param && SERVICE_OPTIONS.includes(param)) {
      setForm((prev) => ({ ...prev, service: param }));
    }
  }, [searchParams]);

  const field = (key) => ({
    value: form[key],
    maxLength: key === "message" ? 2000 : key === "phone" ? 20 : 100,
    onChange: (e) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [key]: value }));
      if (fieldErrors[key]) setFieldErrors((prev) => ({ ...prev, [key]: "" }));
    },
  });

  const send = async (e) => {
    e.preventDefault();
    const errs = validateFields(form);
    const problem = validate(form);
    if (Object.keys(errs).length || problem) {
      setFieldErrors(errs);
      setNotice({ type: "danger", text: problem || "Please correct the highlighted fields." });
      return;
    }

    setBusy(true);
    setNotice({ type: "", text: "" });
    try {
      await api("/enquiries", "POST", form);
      setForm({ name: "", phone: "", email: "", service: "General", message: "" });
      setFieldErrors({});
      setNotice({
        type: "success",
        text: "Thank you! Your enquiry has been submitted successfully. We will get back to you soon.",
      });
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      id="contact-page-area"
      className="contact-page-area bg-sky pd-top-100 pd-bottom-100 bg-relative"
    >
      <div className="container">
        <div className="contact-page-inner">
          <div className="row justify-content-center g-5">
            <div className="col-lg-6 pe-xl-5">
              <h2 className="h3 mb-4">Write a message</h2>
              <form onSubmit={send} noValidate>
                <div className="mb-3">
                  <div className="single-input-inner style-bg mb-0">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      aria-label="Name"
                      aria-invalid={!!fieldErrors.name}
                      required
                      {...field("name")}
                    />
                  </div>
                  {fieldErrors.name && <p className="hn-field-error">{fieldErrors.name}</p>}
                </div>

                <div className="mb-3">
                  <div className="single-input-inner style-bg mb-0">
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      aria-label="Phone"
                      aria-invalid={!!fieldErrors.phone}
                      required
                      {...field("phone")}
                    />
                  </div>
                  {fieldErrors.phone && <p className="hn-field-error">{fieldErrors.phone}</p>}
                </div>

                <div className="mb-3">
                  <div className="single-input-inner style-bg mb-0">
                    <input
                      type="email"
                      placeholder="Email Address *"
                      aria-label="Email"
                      aria-invalid={!!fieldErrors.email}
                      required
                      {...field("email")}
                    />
                  </div>
                  {fieldErrors.email && <p className="hn-field-error">{fieldErrors.email}</p>}
                </div>

                <div className="mb-3">
                  <div className="single-input-inner style-bg mb-0">
                    <select
                      className="hn-service-select"
                      aria-label="Service Interested In"
                      value={form.service}
                      onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          Service: {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="single-input-inner style-bg mb-0">
                    <textarea
                      placeholder="How can we help you? *"
                      aria-label="Message"
                      aria-invalid={!!fieldErrors.message}
                      required
                      {...field("message")}
                    />
                  </div>
                  {fieldErrors.message && <p className="hn-field-error">{fieldErrors.message}</p>}
                </div>

                <div className="btn-wrap">
                  <button
                    type="submit"
                    className="btn btn-black border-radius"
                    disabled={busy}
                  >
                    {busy ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      "Send A Message"
                    )}
                  </button>
                </div>

                {notice.text && (
                  <div
                    role="status"
                    className={`alert alert-${notice.type} mt-3 mb-0`}
                  >
                    {notice.text}
                  </div>
                )}
              </form>
            </div>

            <div className="col-lg-6">
              <div className="section-title mb-0">
                <p className="sub-title">Quick Contact</p>
                <h2 className="title">
                  Professional Accounting, GST &amp; Income Tax Solutions
                </h2>
                <p className="content">
                  We provide professional Accounting, GST, Income Tax, TDS,
                  TCS, PAN and TAN services with trusted financial guidance
                  for businesses, firms and individuals to manage their
                  accounts and taxation work smoothly and efficiently.
                </p>

                <div className="media single-list-media style-3 mt-4">
                  <div className="media-left">
                    <img src="/assets/img/icon/8.png" alt="" />
                  </div>
                  <div className="media-body align-self-center">
                    <p>Have any question?</p>
                    <h3 className="h5">
                      <a href="tel:+919624454507" className="text-dark text-decoration-none">
                        +91 96244 54507
                      </a>
                    </h3>
                  </div>
                </div>

                <div className="media single-list-media style-3 mt-4">
                  <div className="media-left">
                    <img src="/assets/img/icon/9.png" alt="" />
                  </div>
                  <div className="media-body align-self-center">
                    <p>Write email</p>
                    <h3 className="h5" style={{ wordBreak: "break-word" }}>
                      <a href="mailto:hemendrakhandhar@gmail.com" className="text-dark text-decoration-none">
                        hemendrakhandhar@gmail.com
                      </a>
                    </h3>
                  </div>
                </div>

                <div className="media single-list-media style-3 mt-4 mb-0">
                  <div className="media-left">
                    <img src="/assets/img/icon/10.png" alt="" />
                  </div>
                  <div className="media-body align-self-center">
                    <p>Visit us</p>
                    <h3 className="h5">
                      Shop No. 17, First Floor, Hotel Indraprasth, Porbandar,
                      Gujarat - 360575, India.
                    </h3>
                    <p className="mb-1">Monday to Saturday: 10:00 AM to 8:00 PM</p>
                    <p>Sunday: By Appointment Only (office availability may vary)</p>
                    <a
                      className="btn btn-black border-radius mt-2"
                      href="https://www.google.com/maps/dir/?api=1&destination=21.6389797,69.6068994"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
