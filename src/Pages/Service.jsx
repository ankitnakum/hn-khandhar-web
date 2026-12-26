import React from 'react';
import { Link } from 'react-router-dom';

const SERVICES = [
  { to: '/accounting', title: 'Accounting', icon: '/assets/img/service-icon/1.png', desc: 'Bookkeeping, ledgers, reconciliation, and financial statements.' },
  { to: '/incometax', title: 'Income Tax', icon: '/assets/img/service-icon/2.png', desc: 'ITR filing, tax planning, calculation, and compliance guidance.' },
  { to: '/gst', title: 'GST', icon: '/assets/img/service-icon/3.png', desc: 'GST registration, GSTR-1/3B returns, ITC reconciliation, and notices.' },
  { to: '/tds', title: 'TDS & TCS', icon: '/assets/img/service-icon/4.png', desc: 'Quarterly returns, challan matching, Form 16/16A, and corrections.' },
  { to: '/servicepan', title: 'PAN', icon: '/assets/img/service-icon/5.png', desc: 'New PAN application, corrections, updates, and linking support.' },
  { to: '/tan', title: 'TAN', icon: '/assets/img/service-icon/1.png', desc: 'New TAN registration, corrections, and compliance assistance.' },
  { to: '/homeloan', title: 'Home Loan', icon: '/assets/img/service-icon/2.png', desc: 'Eligibility check, documentation, EMI planning, and bank coordination.' },
];

function Service() {
  return (
    <>
      <Bannerarea />
      <Banner />
      <Servicearea />
      <Workprocess />
    </>
  );
}

function Bannerarea() {
  return (
    <div className="banner-area bg-relative pd-bottom-120 banner-small-inner bg-light bg-cover text-center">
      <img className="left_image_bounce position-bottom-left" src="/assets/img/about/4.png" alt="" />
      <div className="container">
        <p className="hn-eyebrow">Our Services</p>
        <h1 className="hn-service-banner-title">No matter the challenge, we build on what we know works and elevate your vision of success</h1>
        <div className="scroll-down top_image_bounce">
          <a href="#service-area" aria-label="Scroll to services list">
            <img src="/assets/img/icon/12.svg" alt="" width={24} height={48} />
          </a>
        </div>
      </div>
    </div>
  );
}

function Banner() {
  return (
    <div className="banner-area">
      <img
        src="/assets/img/bg/14.webp"
        alt="H.N. Khandhar Services"
        width={1280}
        height={366}
        className="w-100"
        fetchPriority="high"
      />
    </div>
  );
}

function Servicearea() {
  return (
    <div id="service-area" className="service-area bg-sky pd-top-110 pd-bottom-90 bg-relative">
      <img className="left_image_bounce position-top-right" src="/assets/img/about/4.png" alt="" />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center">
              <p className="sub-title">{"//"} OUR SERVICES</p>
              <h2 className="title">Trusted And Experienced Tax Preparation</h2>
            </div>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          {SERVICES.map((svc) => (
            <div className="col-lg-4 col-md-6" key={svc.to}>
              <div className="single-service-inner h-100 d-flex flex-column">
                <div className="thumb">
                  <img src={svc.icon} alt={svc.title} />
                </div>
                <div className="details d-flex flex-column flex-grow-1">
                  <h3 className="h4"><Link to={svc.to}>{svc.title}</Link></h3>
                  <p className="text-muted mb-3 flex-grow-1">{svc.desc}</p>
                  <Link className="case-view-btn" to={svc.to}>
                    <span>View Details</span> +
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Workprocess() {
  return (
    <div className="work-process bg-black p-4 p-lg-0">
      <div className="row g-0">
        <div className="col-lg-6">
          <div className="work-process-thumb">
            <img
              src="/assets/img/service/7.webp"
              alt="Our Work Process"
              width={900}
              height={715}
              className="w-100"
              loading="lazy"
              decoding="async"
            />
            <div className="quote-wrap">
              <h4>Quality, Trust, and Expertise</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-5 offset-lg-1 align-self-center">
          <div className="section-title style-white mb-0 pd-top-100 pd-bottom-100 pe-lg-4">
            <p className="sub-title">{"//"} Our Process</p>
            <h2 className="title">Our Work Process</h2>
            <div className="media single-list-media style-2 mt-4">
              <div className="media-left">01</div>
              <div className="media-body align-self-center">
                <h3 className="h4">Make An Appointment</h3>
              </div>
            </div>
            <div className="media single-list-media style-2 mt-4">
              <div className="media-left">02</div>
              <div className="media-body align-self-center">
                <h3 className="h4">Meet Our Professional</h3>
              </div>
            </div>
            <div className="media single-list-media style-2 mt-4">
              <div className="media-left">03</div>
              <div className="media-body align-self-center">
                <h3 className="h4">Dedicated Client Assistance</h3>
              </div>
            </div>
            <div className="mt-4">
              <Link to="/contact" className="btn btn-border-base text-white">
                Request a Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
