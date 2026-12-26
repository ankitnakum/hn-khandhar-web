import React from 'react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../Common/FaqAccordion';

const FAQS = [
  {
    q: '1. What Accounting Services Do You Provide?',
    a: 'We provide complete accounting services including bookkeeping, ledger maintenance, financial statements, GST-ready accounts, expense tracking, and monthly reporting.',
  },
  {
    q: '2. Who Needs Accounting Services?',
    a: 'Small businesses, startups, shop owners, companies, and professionals who need accurate financial records and tax-ready accounting reports.',
  },
  {
    q: '3. Do You Maintain Monthly Accounts?',
    a: 'Yes, we provide monthly accounting, reconciliation, profit & loss reports, and complete financial tracking for better business control.',
  },
  {
    q: '4. How Secure Is My Financial Data?',
    a: 'Your financial data is fully confidential and securely managed with professional accounting standards and proper record protection.',
  },
];

function Accounting() {
  return (
    <>
      <div className="banner-area bg-sky pd-bottom-80 banner-small-inner text-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <p className="hn-eyebrow">
                ACCOUNTING SERVICES
              </p>
              <h1 className="hn-service-banner-title">
                Professional Accounting, Bookkeeping &amp; Financial Reporting Solutions
              </h1>
              <p className="hn-service-banner-desc">
                We provide complete accounting services including bookkeeping, ledger maintenance, GST-ready records,
                expense tracking, financial statements and business accounting support.
                Our goal is to keep your accounts accurate, organized and fully compliant.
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
          <img src="/assets/img/9.webp" width={1200} height={800} fetchPriority="high" className="hn-service-hero-img" alt="Accounting Services" />
          <h2>Professional Accounting &amp; Bookkeeping Services for Businesses</h2>
          <p>
            We provide complete accounting solutions for individuals, startups, and businesses including bookkeeping,
            ledger maintenance, expense tracking, bank reconciliation, and financial record management.
            Our services ensure accurate financial data, proper compliance, and organized accounting systems
            to help you make better business decisions.
          </p>
          <h3>Accurate Financial Reporting &amp; Business Support</h3>
          <p>
            Our accounting team prepares detailed financial statements such as profit &amp; loss accounts, balance sheets,
            and monthly reports to keep your business performance clear and transparent.
            We focus on accuracy, compliance, and timely reporting so you can focus on growing your business
            while we manage your accounts professionally.
          </p>
          <div className="mt-4">
            <Link to="/contact?service=Accounting" className="btn btn-black border-radius">
              Enquire About Accounting
            </Link>
          </div>
        </div>
      </div>

      <div className="counter-area bg-light pd-top-90 pb-5">
        <div className="container">
          <div className="counter-area-inner">
            <p className="overlay-title" aria-hidden="true">Account</p>
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">15</span> +</h2>
                  <h3 className="h6">Years of Accounting Experience</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">1500</span> +</h2>
                  <h3 className="h6">Accounts &amp; Bookkeeping Projects Completed</h3>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="single-counter-inner text-center">
                  <h2><span className="counter">100</span> %</h2>
                  <h3 className="h6">Accurate Financial Reporting</h3>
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

      <FaqAccordion title="Accounting Services FAQs" items={FAQS} />
    </>
  );
}

export default Accounting;
