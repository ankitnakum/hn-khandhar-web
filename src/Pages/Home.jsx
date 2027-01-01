import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
   <>
   <Banner/>
   <Container/>
   <Introarea/>
   <Aboutarea/>
   <Planning/>
   <Planningarea/>
   <Casestudy/>
   <Teamarea/>

 

   </>
  )
}
function Banner(){
    return(
        <>
         <div className="banner-area pd-bottom-120 banner-small-inner banner-small-inner-2" style={{paddingBottom:"2px"}}>
  <div className="container">
    <div className="row">
      <div className="col-xl-7 col-lg-9">
        <p className="hn-eyebrow">Hi, we’re H.N. Khandhar</p>
        <h1 className="hn-hero-title">Professional Accounting &amp; Tax Consultancy</h1>
      </div>
      <div className="col-xl-4 offset-xl-1 col-lg-9 mt-3 mt-xl-0 align-self-center">
        <p>  We provide complete Accounting, GST, Income Tax, TDS, TCS,
  PAN, TAN and financial consultancy services for businesses,
  firms, shop owners and individuals. Our goal is to deliver
  reliable, accurate and professional financial solutions that
  help clients manage taxation, compliance and business records
  smoothly and efficiently.</p>
      </div>
    </div>
  </div>
</div>

        </>
    )
}

function Container(){
    return(
        <>
       <div className="container">
  <div className="banner-video-area banner-video-area-4 bg-relative">
    <div className="scroll-down">
      <a href="#about-area" aria-label="Scroll to about section">
        <img src="/assets/img/icon/12.svg" alt="" width={24} height={48} />
      </a>
    </div> 
    <div className="slider banner-slider">
      <div className="hn-hero-frame">
        <img
          src="/assets/img/1.webp"
          alt="H.N. Khandhar Accounting and Tax Consultancy"
          width={1280}
          height={853}
          className="hn-hero-img"
          fetchPriority="high"
          decoding="sync"
        />
      </div>
    </div>
    <div className="banner-call">
      <a href="tel:+919624454507">Call us: +91 96244 54507</a>
    </div>
    <div className="banner-slider-control">
      <div className="slider-dots" />
    </div>
  </div>
</div>

        </>
    )
}


function Introarea(){
    return(
        <>
     
<div className="intro-area pd-top-90 mt-md-4">
  <div className="container">
    <div className="row">

      {/* CARD 1 */}
      <div className="col-lg-3 col-md-6">
        <div className="intro-area-inner">
          <div className="thumb mb-4">
            <img src="/assets/img/icon/13.svg" alt="" width={50} height={50} />
          </div>

          <div className="details">
            <h2 className="h4">Accounting Work</h2>

            <p>
              Professional accounting solutions for businesses,
              shops and individuals with accurate financial records.
            </p>

            <Link className="read-more-text" to="/accounting" aria-label="Accounting Work service details">
              <span className="hide-text">Service details</span>
              <img src="/assets/img/icon/17.svg" alt="" width={18} height={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="col-lg-3 col-md-6">
        <div className="intro-area-inner">
          <div className="thumb mb-4">
            <img src="/assets/img/icon/14.svg" alt="" width={50} height={50} />
          </div>

          <div className="details">
            <h2 className="h4">GST &amp; Income Tax</h2>

            <p>
              Complete GST registration, GST return filing
              and Income Tax consultancy services.
            </p>

            <Link className="read-more-text" to="/gst" aria-label="GST and Income Tax service details">
              <span className="hide-text">Service details</span>
              <img src="/assets/img/icon/17.svg" alt="" width={18} height={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* CARD 3 */}
      <div className="col-lg-3 col-md-6">
        <div className="intro-area-inner">
          <div className="thumb mb-4">
            <img src="/assets/img/icon/15.svg" alt="" width={50} height={50} />
          </div>

          <div className="details">
            <h2 className="h4">TDS &amp; TCS Services</h2>

            <p>
              Reliable TDS and TCS related services with
              proper documentation and tax compliance.
            </p>

            <Link className="read-more-text" to="/tds" aria-label="TDS and TCS service details">
              <span className="hide-text">Service details</span>
              <img src="/assets/img/icon/17.svg" alt="" width={18} height={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* CARD 4 */}
      <div className="col-lg-3 col-md-6">
        <div className="intro-area-inner">
          <div className="thumb mb-4">
            <img src="/assets/img/icon/16.svg" alt="" width={50} height={50} />
          </div>

          <div className="details">
            <h2 className="h4">PAN &amp; TAN Services</h2>

            <p>
              Fast and professional PAN, TAN and
              financial consultancy solutions for clients.
            </p>

            <Link className="read-more-text" to="/servicepan" aria-label="PAN and TAN service details">
              <span className="hide-text">Service details</span>
              <img src="/assets/img/icon/17.svg" alt="" width={18} height={18} />
            </Link>
          </div>
        </div>
      </div>

    </div>
  </div>
</div>
        </>
    )
}

function Aboutarea(){
    return(
        <>
    
<div id="about-area" className="about-area pd-top-90">
  <div className="container">
    <div className="row">

      {/* LEFT IMAGES */}
      <div
        className="col-lg-6 col-md-9 wow animated fadeInLeft"
        data-wow-duration="1.5s"
        data-wow-delay="0.3s"
      >
        <div className="about-thumb-area pe-0 pb-0">

          <img
            className="about-img-1 mb-3"
            src="/assets/img/3.webp"
            alt="Accounting work"
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
          />

          <img
            className="about-img-1"
            src="/assets/img/5.webp"
            alt="Financial records"
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
          />

          <Link
            className="video-play-btn-inner"
            to="/service"
            aria-label="View our services"
          >
            <img
              className="about-img-video rotation_image"
              src="/assets/img/about/20.png"
              alt=""
              width={160}
              height={160}
              loading="lazy"
              decoding="async"
            />
          </Link>

        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div
        className="col-lg-6 align-self-center wow animated fadeInRight"
        data-wow-duration="1.5s"
        data-wow-delay="0.3s"
      >
        <div className="section-title mb-0 mt-5 mt-lg-0">

          <p className="sub-title">
            About Our Services
          </p>

          <h2 className="title mb-4">
            Complete Accounting, GST &amp; Income Tax Solutions
          </h2>

          <img
            src="/assets/img/2.webp"
            alt="Complete accounting and tax solutions"
            width={900}
            height={599}
            loading="lazy"
            decoding="async"
          />

          <p className="content">
            We provide professional Accounting Work,
            Income Tax, GST, TDS, TCS, PAN and TAN
            related services for businesses, firms,
            shop owners and individuals with complete
            financial support and guidance.
          </p>

          <p className="content">
            Our goal is to deliver accurate, reliable
            and professional consultancy services that
            help clients manage taxation, accounting,
            compliance and business records smoothly
            and efficiently.
          </p>

          <div className="btn-wrap">
            <Link
              className="btn btn-border-base"
              to="/contact"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>
        </>
    )
}

function Planning(){
    return(
        <>
 <div className="planning-section-title text-center pd-top-120 pd-bottom-110">
  <div className="planning-section-title-left">
    <Link to="/accounting">Accounting Work. </Link>
    <Link to="/incometax">Income Tax. </Link>
    <Link to="/gst">GST Services. </Link>
    <Link to="/tds">TDS &amp; TCS. </Link>
    <Link to="/servicepan">PAN &amp; TAN. </Link>
    <Link to="/accounting">Accounting Work. </Link>
    <Link to="/incometax">Income Tax. </Link>
    <Link to="/gst">GST Services. </Link>
  </div>

  <div className="planning-section-title-right">
    <Link to="/service">Financial Consultancy. </Link>
    <Link to="/gst">GST Return Filing. </Link>
    <Link to="/accounting">Business Accounting. </Link>
    <Link to="/incometax">Tax Solutions. </Link>
    <Link to="/accounting">Book Keeping. </Link>
    <Link to="/service">Financial Consultancy. </Link>
    <Link to="/gst">GST Return Filing. </Link>
    <Link to="/accounting">Business Accounting. </Link>
    <Link to="/incometax">Tax Solutions. </Link>
    <Link to="/accounting">Book Keeping. </Link>
  </div>
</div>

        
        </>
    )
}

function Planningarea(){
    return(
        <>
   

<div className="planning-area bg-sky pd-top-120 pd-bottom-120">
  <div className="container">
    <div className="row align-items-center">

      {/* LEFT CONTENT */}
      <div className="col-lg-6">

        <div className="section-title">

          <p className="sub-title">
            Our Services
          </p>

          <h2 className="title mb-4">
            Complete Accounting, GST &amp; Income Tax Solutions
          </h2>

          <p className="content mb-4">
            We provide professional Accounting Work,
            GST Registration, Income Tax Return,
            TDS, TCS, PAN, TAN and financial
            consultancy services for businesses,
            firms and individuals.
          </p>

          <div className="row">

            <div className="col-md-6 mb-3">
              <div className="service-box p-3 bg-white shadow-sm rounded">
                <h3 className="h5">Accounting Work</h3>
                <p className="mb-0">
                  Professional bookkeeping and accounting services.
                </p>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="service-box p-3 bg-white shadow-sm rounded">
                <h3 className="h5">GST Services</h3>
                <p className="mb-0">
                  GST registration and return filing solutions.
                </p>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="service-box p-3 bg-white shadow-sm rounded">
                <h3 className="h5">Income Tax</h3>
                <p className="mb-0">
                  Income tax return and consultancy support.
                </p>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="service-box p-3 bg-white shadow-sm rounded">
                <h3 className="h5">PAN &amp; TAN</h3>
                <p className="mb-0">
                  PAN, TAN and TDS related services.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="col-lg-6 text-center mt-5 mt-lg-0">

        <img
          src="/assets/img/6.webp"
          alt="H.N. Khandhar Accounting and Tax Consultant"
          width={900}
          height={600}
          className="img-fluid rounded shadow"
          loading="lazy"
          decoding="async"
        />

        <div className="mt-4">

          <h3 className="h4">H.N. Khandhar</h3>

          <p>
            Trusted Accounting & Tax Consultant
          </p>

          <p>
            <a href="tel:+919624454507" className="text-dark text-decoration-none">
              <i className="fas fa-phone me-2 text-warning" />
              +91 96244 54507
            </a>
          </p>

          <p>
            <a href="mailto:hemendrakhandhar@gmail.com" className="text-dark text-decoration-none">
              <i className="fas fa-envelope me-2 text-warning" />
              hemendrakhandhar@gmail.com
            </a>
          </p>

        </div>

      </div>

    </div>
  </div>
</div>

        </>
    )
}

function Casestudy(){
    return(
        <>
 

<div className="case-study-area bg-black pd-top-110">
  <div className="container">

    {/* SECTION TITLE */}
    <div className="section-title style-white">
      <div className="row align-items-center">

        <div className="col-lg-6 col-md-10">
          <p className="sub-title">
            Our Professional Services
          </p>

          <h2 className="title">
            Trusted Accounting &amp; Tax Consultancy Solutions
          </h2>
        </div>

        <div className="col-lg-6 text-lg-end mt-4 mt-lg-0">
          <Link className="video-play-btn-inner" to="/service" aria-label="Explore all services">
            <img
              className="rotation_image"
              src="/assets/img/about/23.png"
              alt=""
            />
          </Link>
        </div>

      </div>
    </div>

    {/* SERVICE CARDS */}
    <div className="row">

      {/* CARD 1 */}
      <div className="col-lg-4 col-md-6">
        <div className="single-case-study-inner style-2">

          <div className="thumb">
            <img
              src="/assets/img/7.webp"
              alt="Accounting Work"
              width={800}
              height={533}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="details">
            <div className="row align-items-center">

              <div className="col-8">
                <h3 className="h5 text-white mb-0">
                  <Link to="/accounting">
                    Accounting Work
                  </Link>
                </h3>
              </div>

              <div className="col-4 text-end">
                <Link className="cs-read-more" to="/accounting" aria-label="Accounting Work details">
                  <img
                    src="/assets/img/icon/17.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* CARD 2 */}
      <div className="col-lg-4 col-md-6">
        <div className="single-case-study-inner style-2">

          <div className="thumb">
            <img
              src="/assets/img/8.webp"
              alt="GST and Income Tax"
              width={800}
              height={534}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="details">
            <div className="row align-items-center">

              <div className="col-8">
                <h3 className="h5 text-white mb-0">
                  <Link to="/gst">
                    GST &amp; Income Tax
                  </Link>
                </h3>
              </div>

              <div className="col-4 text-end">
                <Link className="cs-read-more" to="/gst" aria-label="GST and Income Tax details">
                  <img
                    src="/assets/img/icon/17.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* CARD 3 */}
      <div className="col-lg-4 col-md-6">
        <div className="single-case-study-inner style-2">

          <div className="thumb">
            <img
              src="/assets/img/6.webp"
              alt="PAN, TAN and TDS Services"
              width={900}
              height={600}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="details">
            <div className="row align-items-center">

              <div className="col-8">
                <h3 className="h5 text-white mb-0">
                  <Link to="/tds">
                    PAN, TAN &amp; TDS Services
                  </Link>
                </h3>
              </div>

              <div className="col-4 text-end">
                <Link className="cs-read-more" to="/tds" aria-label="PAN, TAN and TDS Services details">
                  <img
                    src="/assets/img/icon/17.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>

  </div>
</div>


        </>
    )
}

function Teamarea(){
    const tabs = [
      {
        id: 'accounting',
        title: 'Accounting Work',
        subtitle: 'Professional bookkeeping & accounting services',
        img: '/assets/img/14.webp',
        w: 900,
        h: 1350,
        alt: 'Accounting Work',
      },
      {
        id: 'gst',
        title: 'GST & Income Tax',
        subtitle: 'GST registration & tax return filing',
        img: '/assets/img/about/25.webp',
        w: 690,
        h: 736,
        alt: 'GST and Income Tax',
      },
      {
        id: 'pan',
        title: 'PAN, TAN & TDS',
        subtitle: 'Reliable taxation & compliance services',
        img: '/assets/img/about/24.webp',
        w: 690,
        h: 736,
        alt: 'PAN, TAN and TDS',
      },
      {
        id: 'consultancy',
        title: 'Financial Consultancy',
        subtitle: 'Expert business & financial guidance',
        img: '/assets/img/about/25.webp',
        w: 690,
        h: 736,
        alt: 'Financial Consultancy',
      },
    ];
    const [activeTab, setActiveTab] = React.useState('accounting');
    const current = tabs.find((t) => t.id === activeTab) || tabs[0];

    return(
        <>
<div className="team-area pd-top-120 pd-bottom-120">
  <div className="container">

    <div className="row align-items-center">

      {/* LEFT CONTENT */}
      <div className="col-lg-6 align-self-center">

        <div className="section-title mb-0 mt-4 mt-lg-0">

          <p className="sub-title">
            Professional Services
          </p>

          <h2 className="title">
            We Provide Trusted Financial Solutions
          </h2>

        </div>

        <ul
          className="service-tab-inner style-2 nav nav-tabs mt-lg-5 mt-4"
          role="tablist"
        >
          {tabs.map((tab) => (
            <li className="nav-item" role="presentation" key={tab.id}>
              <button
                className={`nav-link ${activeTab === tab.id ? 'active color-black' : ''}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.title}
                <span>{tab.subtitle}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT IMAGE */}
      <div className="col-lg-6 mt-4 mt-lg-0 text-center">
        <div className="tab-content">
          <div className="tab-pane fade show active" role="tabpanel">
            <img
              src={current.img}
              alt={current.alt}
              width={current.w}
              height={current.h}
              className="img-fluid rounded shadow"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>

    </div>
  </div>
</div>

        </>
    )
}





export default Home