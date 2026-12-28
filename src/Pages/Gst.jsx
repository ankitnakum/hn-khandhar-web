import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. Who needs GST registration?',
    a: 'Any business whose turnover exceeds the government limit or who does inter-state supply must register for GST. We help in complete GST registration process with required documentation.',
  },
  {
    q: '2. What GST returns need to be filed?',
    a: 'Businesses generally need to file GSTR-1, GSTR-3B and annual returns as applicable. We ensure timely and accurate GST return filing to avoid penalties.',
  },
  {
    q: '3. Can GST be corrected after filing?',
    a: 'Yes, GST amendments and corrections can be made in subsequent returns. We provide expert assistance for corrections and reconciliation of GST data.',
  },
  {
    q: '4. Do you provide GST support for businesses?',
    a: 'Yes, we provide complete GST support including registration, return filing, compliance management, notice handling and advisory services for businesses and professionals.',
  },
];

function Gst() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <p className="hn-eyebrow">
                GST REGISTRATION &amp; RETURN SERVICES
              </p>
              <h1 className="hn-service-banner-title">
                Complete GST Compliance, Filing &amp; Business Registration Support
              </h1>
              <p className="hn-service-banner-desc">
                We provide complete GST services including new GST registration, monthly
                and quarterly GST return filing (GSTR-1, GSTR-3B), input tax credit
                reconciliation, GST amendments, and compliance support. Our service
                ensures accurate filing as per GST law, helping businesses avoid penalties
                and maintain smooth tax operations.
              </p>
              <div className="scroll-down top_image_bounce mt-4">
                <a href="#service-details-area" aria-label="Scroll to details">
                  <img src="/assets/img/icon/12.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="service-details-area" className="service-details bg-sky pd-bottom-100">
        <div className="container">
          <img src="/assets/img/12.webp" width={1200} height={800} fetchPriority="high" className="hn-service-hero-img" alt="GST Registration and Return Services" />
          <h2>Complete GST Registration, Filing &amp; Compliance Services</h2>
          <p>
            We provide complete GST solutions including new GST registration,
            monthly and quarterly return filing (GSTR-1, GSTR-3B), input tax credit
            reconciliation, e-way bill assistance, and GST amendment services.
            Our focus is to ensure accurate and timely compliance as per GST laws
            to help businesses operate smoothly without penalties.
          </p>
          <h3>Reliable GST Support for Businesses &amp; Professionals</h3>
          <p>
            Our GST services cover complete end-to-end compliance including return
            filing, data reconciliation, tax calculation, notice handling, and advisory
            support. Whether you are a small business, trader, or company, we ensure
            hassle-free GST management with proper documentation and government compliance.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=GST" className="btn btn-black border-radius">
              Enquire About GST Services
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <p className="overlay-title" aria-hidden="true">GST</p>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">9</span> +</h2>
                  <h3 className="h6">Years of GST Experience (Since 2017)</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">1500</span> +</h2>
                  <h3 className="h6">GST Returns Filed Successfully</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h3 className="h6">Accurate Tax Compliance</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h3 className="h4">Professional Client Support</h3>
                  <p className="h6 mb-0">GST Assistance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FaqAccordion title="GST Services: Frequently Asked Questions" items={FAQS} />
    </>
  );
}

export default Gst;
