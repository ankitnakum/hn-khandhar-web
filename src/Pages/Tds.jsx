import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. What is TDS and why is it required?',
    a: 'TDS (Tax Deducted at Source) is a system where tax is deducted at the time of income payment. It ensures regular tax collection and compliance with Income Tax rules.',
  },
  {
    q: '2. Who is required to file TDS returns?',
    a: 'Any individual, business, or organization who deducts TDS is required to file quarterly TDS returns as per Income Tax regulations.',
  },
  {
    q: '3. What forms are used for TDS filing?',
    a: 'Common TDS forms include Form 24Q (salary), 26Q (non-salary), and 27Q (NRI payments). These are filed quarterly with the Income Tax Department.',
  },
  {
    q: '4. What happens if TDS is not filed on time?',
    a: 'Late filing of TDS returns may lead to penalties, interest charges, and notices from the Income Tax Department. Timely compliance is very important.',
  },
];

function Tds() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <p className="hn-eyebrow">
                TDS COMPLIANCE &amp; FILING SERVICES
              </p>
              <h1 className="hn-service-banner-title">
                Accurate TDS Return Filing, Correction &amp; Advisory Services
              </h1>
              <p className="hn-service-banner-desc">
                We provide complete TDS (Tax Deducted at Source) compliance solutions including
                quarterly return filing, challan reconciliation, Form 16/16A generation,
                correction statements, and deduction advisory. Our service ensures that
                all TDS entries are accurately reported as per Income Tax rules, helping
                individuals, businesses, and firms avoid penalties and maintain full compliance
                with government regulations.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="service-details-area" className="service-details bg-sky pd-bottom-100">
        <div className="container">
          <img src="/assets/img/11.webp" width={1200} height={800} fetchPriority="high" className="hn-service-hero-img" alt="TDS Compliance and Filing Services" />
          <h2>Complete TDS Filing &amp; Compliance Services for Businesses and Individuals</h2>
          <p>
            Our TDS (Tax Deducted at Source) services include end-to-end support for
            accurate deduction, timely deposit, and correct return filing as per Income
            Tax regulations. We ensure proper challan matching, PAN validation, and
            error-free reporting to avoid penalties and notices from the department.
          </p>
          <h3>Reliable TDS Management with Full Compliance Support</h3>
          <p>
            We handle quarterly TDS return filing (Form 24Q, 26Q, 27Q), issuance of
            Form 16/16A, correction statements, and advisory for salary and non-salary
            deductions. Our goal is to simplify tax compliance for individuals,
            businesses, and organizations while ensuring 100% accuracy and timely
            submission.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=TDS%20%26%20TCS" className="btn btn-black border-radius">
              Enquire About TDS &amp; TCS
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <p className="overlay-title" aria-hidden="true">TDS</p>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">15</span> +</h2>
                  <h3 className="h6">Years of Tax Compliance Experience</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">1200</span> +</h2>
                  <h3 className="h6">TDS Returns Successfully Filed</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h3 className="h6">Accurate Challan Reconciliation</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h3 className="h4">Professional Client Support</h3>
                  <p className="h6 mb-0">Compliance Help</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FaqAccordion title="TDS Services – FAQs" items={FAQS} />
    </>
  );
}

export default Tds;
