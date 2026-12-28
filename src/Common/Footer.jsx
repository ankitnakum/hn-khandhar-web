import React, { useState } from "react";
import { Link } from "react-router-dom";
import HNLogo from "./HNLogo";

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    paragraphs: [
      "H.N. Khandhar respects your privacy. When you submit an enquiry through our contact form, we collect your name, phone number, email address, selected service, and message solely to respond to your request and provide consultancy assistance.",
      "Submitted enquiries are stored securely in our website database and may be forwarded via email alert to our office so we can follow up promptly. We do not sell or share your personal details with third-party marketers.",
      "If you would like to update or request deletion of an enquiry you submitted, please contact us at hemendrakhandhar@gmail.com or call +91 96244 54507.",
    ],
  },
  terms: {
    title: "Terms & Services",
    paragraphs: [
      "Information on this website is provided for general overview of our accounting, taxation, and consultancy services in Porbandar, Gujarat. Submitting an enquiry does not create a formal engagement until confirmed by our office.",
      "Service timelines for PAN, TAN, GST, Income Tax, TDS, and Home Loan applications depend on complete documentation and government or bank processing times.",
      "For exact fee quotes, document checklists, or appointments, please reach out directly via our Contact page or office phone number.",
    ],
  },
};

function Footer() {
  const [legalKey, setLegalKey] = useState(null);
  const legal = legalKey ? LEGAL_CONTENT[legalKey] : null;

  return (
    <>
      <footer>
        <div className="footer-overlay">
          <div className="container">
            {/* TOP AREA */}
            <div className="row gy-4">
              {/* COMPANY INFO */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-box">
                  <div className="footer-logo">
                    <Link to="/" aria-label="H.N. Khandhar Home" className="text-decoration-none d-inline-flex">
                      <HNLogo height={46} variant="light" />
                    </Link>
                  </div>
                  <p className="footer-text">
                    Professional Accounting, GST, Income Tax, Business Registration
                    and Financial Services in Porbandar with trusted consultancy
                    and accurate financial solutions.
                  </p>
                  <div className="mt-3">
                    <Link to="/contact" className="btn btn-sm hn-footer-cta">
                      Get Consultation
                    </Link>
                  </div>
                </div>
              </div>

              {/* QUICK LINKS */}
              <div className="col-lg-2 col-md-6">
                <div className="footer-box">
                  <h3 className="footer-title">Quick Links</h3>
                  <ul className="hn-footer-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/service">All Services</Link></li>
                    <li><Link to="/accounting">Accounting</Link></li>
                    <li><Link to="/gst">GST Services</Link></li>
                    <li><Link to="/incometax">Income Tax</Link></li>
                    <li><Link to="/tds">TDS &amp; TCS</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                  </ul>
                </div>
              </div>

              {/* OFFICE DETAILS */}
              <div className="col-lg-4 col-md-6">
                <div className="footer-box">
                  <h3 className="footer-title">Office Address</h3>

                  <div className="footer-contact-item">
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                      </svg>
                    </span>
                    <p>
                      Shop No. 17, First Floor, Hotel Indraprasth, Porbandar,
                      Gujarat - 360575, India.
                      <br />
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=21.6389797,69.6068994"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Directions
                      </a>
                    </p>
                  </div>

                  <div className="footer-contact-item">
                    <span>
                      <i className="fas fa-envelope" />
                    </span>
                    <p>
                      <a href="mailto:hemendrakhandhar@gmail.com">
                        hemendrakhandhar@gmail.com
                      </a>
                    </p>
                  </div>

                  <div className="footer-contact-item">
                    <span>
                      <i className="fas fa-phone" />
                    </span>
                    <p>
                      <a href="tel:+919624454507">+91 96244 54507</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* WORKING HOURS */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-box">
                  <h3 className="footer-title">Working Hours</h3>
                  <div className="working-hours">
                    <div className="work-row">
                      <span>Mon – Sat</span>
                      <span>10:00 AM – 8:00 PM</span>
                    </div>
                    <div className="work-row closed">
                      <span>Sunday</span>
                      <span>By Appointment</span>
                    </div>
                    <p className="footer-text mt-2 mb-0" style={{ fontSize: "12px" }}>
                      Sunday office availability may vary.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FOOTER BOTTOM */}
            <div className="footer-bottom">
              <div className="row align-items-center">
                <div className="col-lg-6 text-center text-lg-start">
                  <p>
                    © {new Date().getFullYear()} H.N. Khandhar Accounting Work.
                    All Rights Reserved.
                  </p>
                </div>

                <div className="col-lg-6 text-center text-lg-end">
                  <p className="hn-legal-links">
                    <button
                      type="button"
                      className="hn-link-btn"
                      onClick={() => setLegalKey("privacy")}
                    >
                      Privacy Policy
                    </button>
                    <span className="mx-2">|</span>
                    <button
                      type="button"
                      className="hn-link-btn"
                      onClick={() => setLegalKey("terms")}
                    >
                      Terms &amp; Services
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {legal && (
        <div
          className="hn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hn-legal-title"
          onClick={() => setLegalKey(null)}
        >
          <div className="hn-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 id="hn-legal-title" className="mb-0">{legal.title}</h4>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setLegalKey(null)}
              />
            </div>
            {legal.paragraphs.map((text, idx) => (
              <p key={idx} className="text-muted mb-3">{text}</p>
            ))}
            <div className="text-end">
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => setLegalKey(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;
