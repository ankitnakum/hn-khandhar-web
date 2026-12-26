import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. What is TAN and why is it required?',
    a: 'TAN (Tax Deduction and Collection Account Number) is required for all persons or entities responsible for deducting or collecting tax at source as per Income Tax rules.',
  },
  {
    q: '2. Who needs to apply for TAN?',
    a: 'Businesses, companies, government offices, and individuals who deduct TDS or TCS must apply for TAN registration.',
  },
  {
    q: '3. Do you provide TAN application assistance?',
    a: 'Yes, we provide complete assistance for TAN application, correction, documentation and approval process with proper guidance.',
  },
  {
    q: '4. How long does TAN registration take?',
    a: 'TAN registration usually takes a few working days depending on document verification and government processing time.',
  },
];

function Tan() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-md-10">
              <p className="hn-eyebrow">
                TAN REGISTRATION SERVICES
              </p>
              <h1 className="hn-service-banner-title">
                Quick &amp; Reliable TAN Registration and Compliance Assistance
              </h1>
              <p className="hn-service-banner-desc">
                We provide complete assistance for TAN (Tax Deduction and Collection Account Number) registration,
                correction, and related compliance services. Our expert guidance ensures smooth application process,
                proper documentation, and hassle-free approval for businesses, deductors, and organizations.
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
          <img src="/assets/img/13.webp" width={1200} height={800} fetchPriority="high" className="hn-service-hero-img" alt="TAN Registration Services" />
          <h2>Professional TAN Registration &amp; Compliance Services</h2>
          <p>
            We provide complete assistance for TAN (Tax Deduction and Collection Account Number)
            registration and related compliance services for businesses, firms and deductors.
            Our service includes new TAN application, correction in existing TAN details, and
            guidance for proper documentation as per Income Tax Department rules. We ensure a
            smooth and hassle-free registration process with accurate filing support.
          </p>
          <h3>Hassle-Free Application &amp; Documentation Support</h3>
          <p>
            Our TAN services help clients avoid errors in application and ensure fast approval.
            We assist in preparing required documents, filling application forms correctly,
            and resolving any issues related to TAN allotment. Our focus is to make the process
            simple, quick and fully compliant with government requirements.
          </p>
          <h3>Reliable Tax Compliance Assistance</h3>
          <p>
            With 15+ years of professional experience in taxation services, we provide trusted
            consultancy for Income Tax, GST, PAN and TAN-related services. Led by Hemendra Narsi
            Khandhar (M.Com), our firm ensures accuracy, transparency and timely support for
            every client, helping businesses stay fully compliant with tax regulations.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=TAN%20Registration" className="btn btn-black border-radius">
              Enquire About TAN Registration
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <p className="overlay-title" aria-hidden="true">TAN</p>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">15</span> +</h2>
                  <h3 className="h6">Years Of Tax Consultancy Experience</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">1200</span> +</h2>
                  <h3 className="h6">Income Tax Returns Successfully Filed</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">800</span> +</h2>
                  <h3 className="h6">TAN Registrations &amp; Corrections</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h3 className="h6">Accurate &amp; Compliant Tax Filing</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FaqAccordion title="TAN Registration FAQs" items={FAQS} />
    </>
  );
}

export default Tan;
