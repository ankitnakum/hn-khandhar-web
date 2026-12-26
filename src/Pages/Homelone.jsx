import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. What Documents Are Required For Home Loan?',
    a: 'Basic documents include identity proof, address proof, income proof, bank statements, and property-related documents depending on bank requirements.',
  },
  {
    q: '2. How Much Loan Can I Get?',
    a: 'Loan amount depends on your income, credit score, repayment capacity, and property value. Banks usually approve based on eligibility criteria.',
  },
  {
    q: '3. How Long Does Home Loan Approval Take?',
    a: 'Home loan approval usually takes 2 to 7 working days depending on document verification and bank processing speed.',
  },
  {
    q: '4. Can You Help Me Get Faster Loan Approval?',
    a: 'Yes, we assist in proper documentation, bank coordination, and eligibility checking to help speed up your home loan approval process.',
  },
];

function Homelone() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-md-10">
              <p className="hn-eyebrow">
                HOME LOAN CONSULTANCY SERVICES
              </p>
              <h1 className="hn-service-banner-title">
                Easy &amp; Fast Home Loan Approval Assistance
              </h1>
              <p className="hn-service-banner-desc">
                H N Khandhar provides professional Home Loan consultancy services
                including eligibility check, document preparation, bank coordination,
                EMI calculation and complete loan application support. We help clients
                get smooth and hassle-free home loan approvals from trusted banks
                and financial institutions.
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
          <img src="/assets/img/10.webp" width={1200} height={800} fetchPriority="high" className="hn-service-hero-img" alt="Home Loan Consultancy Services" />
          <h2>Trusted Home Loan Consultancy &amp; Approval Assistance Services</h2>
          <p>
            H N Khandhar provides complete Home Loan consultancy services for individuals,
            families and property buyers. We assist in loan application, document preparation,
            eligibility check and bank coordination to make your home loan process smooth and fast.
            Our goal is to help clients get easy and hassle-free home loan approvals from leading banks.
          </p>
          <h3>Easy Documentation &amp; Fast Loan Approval Process</h3>
          <p>
            We guide clients step-by-step through the home loan process including income verification,
            credit score understanding, required documents and EMI calculation. Our support ensures
            that your application is properly prepared to increase approval chances and reduce delays.
          </p>
          <h3>Reliable Financial Guidance With Professional Support</h3>
          <p>
            With 15+ years of experience in financial consultancy, H N Khandhar is committed to
            providing trustworthy guidance for home loans, property financing and banking assistance.
            We focus on transparent communication, quick response and personalized service for every client.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=Home%20Loan" className="btn btn-black border-radius">
              Enquire About Home Loan
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <p className="overlay-title" aria-hidden="true">Home Loan</p>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">15</span> +</h2>
                  <h3 className="h6">Years Of Financial Guidance</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">800</span> +</h2>
                  <h3 className="h6">Home Loans Successfully Assisted</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h3 className="h6">Loan Approval Support</h3>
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

      <FaqAccordion title="Home Loan FAQs" items={FAQS} />
    </>
  );
}

export default Homelone;
