import React, { useState } from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <Bannerarea />
      <Bglight />
      <Introarea />
      <Aboutarea />
      <Calltoactionarea />
    </>
  );
}
function Bannerarea() {
  return (
    <>
      <div className="banner-area pd-bottom-120 banner-small-inner bg-light bg-relative bg-cover">
        <div className="container">
          <p className="hn-eyebrow">About Our Services</p>

          <h1 className="hn-service-banner-title">
            We provide professional Accounting, GST &amp; Income Tax consultancy
            services for businesses and individuals.
          </h1>

          <div className="row">
            <div className="col-lg-6 mt-lg-4 pt-lg-2">
              <p>
                We offer reliable Accounting Work, GST Registration, Income Tax
                Return, TDS, TCS, PAN and TAN related services with complete
                financial guidance and professional support to help clients
                manage their business and taxation work efficiently.
              </p>
            </div>

            <div className="col-lg-6 order-lg-first text-lg-center">
              <div className="scroll-down top_image_bounce">
                <a href="#about-area" aria-label="Scroll to about details">
                  <img src="/assets/img/icon/12.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Bglight() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-light">
        <div className="container">
          <div className="banner-video-area banner-video-area-2">
            <div className="slider banner-slider">
              <div
                className="slide-item text-center"
                style={{ backgroundImage: 'url("/assets/img/bg/2.webp")' }}
              >
                <button
                  type="button"
                  className="video-play-btn hn-video-play-btn"
                  aria-label="Learn more about H.N. Khandhar services or schedule a consultation"
                  onClick={() => setModalOpen(true)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="#ffffff"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="banner-content-area">
              <p>GST Since</p>
              <h2>2017</h2>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="hn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hn-intro-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="hn-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 id="hn-intro-modal-title" className="h4 mb-0">
                H.N. Khandhar — Trusted Financial Consultancy
              </h3>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setModalOpen(false)}
              />
            </div>
            <p className="text-muted mb-3">
              Serving businesses, shop owners, and individuals in Porbandar with
              Accounting, GST Registration &amp; Returns, Income Tax Filing, TDS &amp; TCS,
              PAN, TAN, and Home Loan consultancy.
            </p>
            <p className="text-muted mb-4">
              Have a question about tax compliance or bookkeeping? Reach out to schedule
              a consultation directly with our office.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link
                to="/contact"
                className="btn btn-dark"
                onClick={() => setModalOpen(false)}
              >
                Schedule a Consultation
              </Link>
              <a href="tel:+919624454507" className="btn btn-outline-dark">
                Call +91 96244 54507
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Introarea() {
  return (
    <>
    

      <div className="intro-area bg-light pd-top-120 pd-bottom-90">
        <div className="container">
          <div className="row g-4">
            {/* Card 1 */}
            <div className="col-lg-4 col-md-6">
              <div className="intro-area-inner border-right-1 ps-lg-3 text-center h-100 shadow-sm p-4 bg-white rounded">
                <div className="thumb mb-4">
                  <img
                    src="assets/img/icon/1.png"
                    alt="Income Tax"
                    style={{ width: "70px" }}
                  />
                </div>

                <div className="details">
                  <h2 className="h4">Income Tax &amp; GST Services</h2>

                  <p>
                    Professional services for Income Tax Return, GST Return,
                    TDS, TCS, PAN Card, TAN Registration and all accounting
                    work.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-lg-4 col-md-6">
              <div className="intro-area-inner border-right-1 ps-lg-3 pe-lg-3 text-center h-100 shadow-sm p-4 bg-white rounded">
                <div className="thumb mb-4">
                  <img
                    src="assets/img/icon/2.png"
                    alt="Accounting"
                    style={{ width: "70px" }}
                  />
                </div>

                <div className="details">
                  <h2 className="h4">Accounting &amp; Financial Work</h2>

                  <p>
                    Complete accounting solutions for businesses with accurate
                    bookkeeping, tax planning, financial records and
                    consultancy.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-lg-4 col-md-6">
              <div className="intro-area-inner ps-lg-3 text-center h-100 shadow-sm p-4 bg-white rounded">
                <div className="thumb mb-4">
                  <img
                    src="assets/img/icon/3.png"
                    alt="Contact"
                    style={{ width: "70px" }}
                  />
                </div>

                <div className="details">
                  <h2 className="h4">Trusted Tax Consultant</h2>

                  <p>
                    H.N. Khandhar <br />
                    Shop No. 17, First Floor, Hotel Indraprasth, Porbandar, Gujarat - 360575, India. <br />
                    Contact: +91 96244 54507
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Aboutarea() {
  const [tab, setTab] = useState("mission");
  const tabContent = {
    mission: [
      "Our mission is to provide accurate, transparent, and trusted accounting and taxation services that help clients manage their finances smoothly and grow confidently.",
      "We focus on delivering professional solutions with honesty, timely support, and complete client satisfaction.",
    ],
    vision: [
      "Our vision is to become one of the most trusted accounting and taxation service providers in Porbandar by maintaining quality, professionalism, and long-term client relationships.",
      "We aim to simplify financial and tax-related work for businesses and individuals through expert guidance and modern solutions.",
    ],
    services: [
      "We provide services including Income Tax Return, GST Return, TDS, TCS, PAN Card, TAN Registration, Accounting Work, Bookkeeping, and Business Financial Consultancy.",
      "Office Address: Shop No. 17, First Floor, Hotel Indraprasth, Porbandar, Gujarat - 360575, India.",
    ],
  };

  return (
    <>
      <div
        id="about-area"
        className="about-area bg-sky bg-relative pd-bottom-90"
      >
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-lg-7 col-md-9">
              <div className="about-thumb-area pb-0 pe-0 me-0 text-center">
                <img
                  className="about-img-1 img-fluid rounded shadow"
                  src="/assets/img/about/14.webp"
                  alt="H.N. Khandhar"
                  width={784}
                  height={677}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="col-lg-5 align-self-center">
              <div className="section-title about-section-title mb-0">
                <p className="sub-title">
                  {"//"} TRUSTED ACCOUNTING &amp; TAX CONSULTANT
                </p>

                <h2 className="title title-small">
                  Professional Accounting &amp; Taxation Services in Porbandar
                </h2>

                <p className="mt-3">
                  H.N. Khandhar provides reliable accounting and taxation
                  services for individuals, businesses, and firms with complete
                  financial solutions and professional guidance.
                </p>

                {/* Tabs */}
                <ul className="mission-vision-tab nav nav-pills mb-3 mt-4 gap-2" role="tablist">
                  {[
                    ["mission", "Our Mission"],
                    ["vision", "Our Vision"],
                    ["services", "Our Services"],
                  ].map(([key, label]) => (
                    <li className="nav-item" role="presentation" key={key}>
                      <button
                        className={`btn btn-black border-radius nav-link ${tab === key ? "active" : ""}`}
                        type="button"
                        role="tab"
                        aria-selected={tab === key}
                        onClick={() => setTab(key)}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Tab Content */}
                <div className="tab-content">
                  <div className="tab-pane fade show active" role="tabpanel">
                    <div className="mission-vision-content">
                      {tabContent[tab].map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


function Calltoactionarea() {
  return (
    <>
    

<div className="call-to-action-area bg-relative pd-top-110 pd-bottom-120">
  

  <div className="container">
    <div className="row justify-content-center">
      <div className="col-xl-7 col-lg-7 col-md-10 align-self-center">
        <div className="section-title mb-0 text-center">

          <h2 className="title">
            Trusted Accounting & Tax Solutions
          </h2>

          <h3 className="small-title">
            H.N. Khandhar provides professional services in 
            Income Tax, GST, TDS, TCS, PAN, TAN, Accounting 
            and other financial solutions with accuracy and trust.
          </h3>

          <p
            style={{
              color: "#666",
              fontSize: "17px",
              lineHeight: "30px",
              marginTop: "20px",
              marginBottom: "30px",
            }}
          >
            We are committed to helping businesses and individuals manage 
            their financial work smoothly and efficiently. Our experienced 
            team focuses on delivering reliable accounting services, tax 
            consultation, GST solutions, and complete financial support 
            with professional guidance and customer satisfaction.
          </p>

          <div className="btn-wrap">
            <Link className="btn btn-black border-radius" to="/contact">
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>

   

     
    </>
  );
}

export default About;
