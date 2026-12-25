import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. What PAN Card Services Do You Provide?',
    a: 'We provide new PAN card applications, PAN card correction, duplicate PAN card support, PAN update services and document guidance.',
  },
  {
    q: '2. Which Documents Are Required For PAN Card?',
    a: 'Basic identity proof, address proof and passport size photo are generally required for PAN card application services.',
  },
  {
    q: '3. How Much Time Does PAN Card Process Take?',
    a: 'PAN card application and correction process usually takes a few working days depending on document verification.',
  },
  {
    q: '4. Do You Provide PAN Card Correction Services?',
    a: 'Yes, we provide PAN card correction and update services including name correction, mobile update and address changes.',
  },
];

function Servicepan() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10">
              <span
                style={{
                  color: '#fa6400',
                  fontSize: '15px',
                  fontWeight: 600,
                  letterSpacing: '1px',
                  display: 'block',
                  marginBottom: '12px',
                }}
              >
                PAN CARD CONSULTANCY SERVICES
              </span>
              <h1 className="hn-service-banner-title">PAN Card Services</h1>
              <p className="hn-service-banner-desc">
                Professional PAN Card application, correction, update and
                document support services with trusted financial consultancy
                and 15+ years of experience.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="service-details-area" className="service-details bg-sky pd-bottom-100">
        <div className="container">
          <img src="/assets/img/pan.png" className="hn-service-hero-img" alt="PAN Card Services" />
          <h2>PAN Card Consultancy Services</h2>
          <p>
            H N Khandhar provides professional PAN Card consultancy services
            for individuals, employees, students, business owners and firms.
            We help clients with new PAN card applications, PAN card correction,
            duplicate PAN card process, PAN linking support and document guidance
            with fast and reliable service.
          </p>
          <h3>Fast &amp; Trusted PAN Card Support</h3>
          <p>
            With 15+ years of experience in financial and taxation services,
            H N Khandhar ensures smooth and accurate PAN card related work
            with proper documentation assistance and professional support
            for every client.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=PAN%20Card" className="btn btn-black border-radius">
              Enquire About PAN Card
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <h2 className="overlay-title">PAN</h2>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">15</span> +</h2>
                  <h6>Years Of Experience</h6>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">500</span> +</h2>
                  <h6>PAN Card Services Completed</h6>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h6>Document Support Assistance</h6>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h4>Professional Client Support</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FaqAccordion title="PAN Card Service Questions" items={FAQS} />
    </>
  );
}

export default Servicepan;
