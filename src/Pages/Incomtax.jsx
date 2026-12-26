import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. What Income Tax Services Do You Provide?',
    a: 'We provide Income Tax Return filing, tax planning, income calculation, and complete consultancy for individuals and businesses.',
  },
  {
    q: '2. Who Can File Income Tax Returns?',
    a: 'Salaried individuals, business owners, professionals and companies who fall under taxable income are required to file Income Tax Returns.',
  },
  {
    q: '3. Do You Help With Tax Saving Planning?',
    a: 'Yes, we provide proper tax saving guidance and planning to help clients reduce tax liability legally under income tax rules.',
  },
  {
    q: '4. How Much Time Does Income Tax Filing Take?',
    a: 'Income Tax Return filing usually takes a short time depending on document availability and client details provided.',
  },
];

function Incometex() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-md-10">
              <p className="hn-eyebrow">
                INCOME TAX CONSULTANCY SERVICES
              </p>
              <h1 className="hn-service-banner-title">
                Professional Income Tax Return Filing &amp; Tax Consultancy Services
              </h1>
              <p className="hn-service-banner-desc">
                H N Khandhar provides trusted Income Tax services including
                Income Tax Return Filing, Tax Consultancy, Tax Planning,
                document support and financial guidance for individuals,
                businesses and professionals with 15+ years of experience.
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
          <img src="/assets/img/tax.webp" width={1200} height={800} fetchPriority="high" className="hn-service-hero-img" alt="Income Tax Consultancy" />
          <h2>Expert Income Tax Return Filing &amp; Consultancy Services</h2>
          <p>
            H N Khandhar offers professional Income Tax consultancy services
            for salaried employees, business owners, professionals and firms.
            We provide complete support for Income Tax Return Filing, tax
            documentation, annual tax calculation and financial record management.
            Our consultancy focuses on helping clients maintain proper tax
            compliance with accurate and timely filing services.
          </p>
          <h3>Simple, Secure &amp; Professional Tax Assistance</h3>
          <p>
            Our Income Tax services are designed to make the taxation process
            simple and stress-free for every client. We assist with tax-related
            documentation, financial guidance and return filing support while
            ensuring transparency and professional consultancy throughout the process.
            Every client receives personalized support according to their financial needs.
          </p>
          <h3>Trusted Consultancy With 15+ Years Of Experience</h3>
          <p>
            Led by Hemendra Narsi Khandhar (M.Com), H N Khandhar has built a
            strong reputation for reliable financial and taxation services in
            Porbandar. With years of practical experience and professional knowledge,
            we continue to provide dependable Income Tax solutions with a focus on
            client satisfaction, accurate work and timely service support.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=Income%20Tax" className="btn btn-black border-radius">
              Enquire About Income Tax
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <p className="overlay-title" aria-hidden="true">Income</p>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">15</span> +</h2>
                  <h3 className="h6">Years Of Tax Experience</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">1200</span> +</h2>
                  <h3 className="h6">Income Tax Returns Filed</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h3 className="h6">Accurate Filing Assistance</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h3 className="h4">Professional Client Support</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FaqAccordion title="Income Tax FAQs" items={FAQS} />
    </>
  );
}

export default Incometex;
