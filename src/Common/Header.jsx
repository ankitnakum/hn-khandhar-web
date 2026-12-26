import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const SERVICE_LINKS = [
  { to: "/service", label: "All Services" },
  { to: "/accounting", label: "Accounting" },
  { to: "/incometax", label: "Income Tax" },
  { to: "/gst", label: "GST Services" },
  { to: "/tds", label: "TDS & TCS" },
  { to: "/tan", label: "TAN Registration" },
  { to: "/servicepan", label: "PAN Card Services" },
  { to: "/homeloan", label: "Home Loan" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close menus whenever route changes
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isServiceActive = SERVICE_LINKS.some((item) => location.pathname === item.to);

  return (
    <>
      <a href="#main-content" className="hn-skip-link">
        Skip to main content
      </a>
      <nav className={`navbar navbar-area navbar-area-2 navbar-expand-lg ${scrolled ? "sticky-active" : ""}`}>
        <div className="container nav-container navbar-bg">
          <div className="responsive-mobile-menu">
            <button
              type="button"
              className={`menu toggle-btn d-block d-lg-none ${menuOpen ? "open" : ""}`}
              aria-expanded={menuOpen}
              aria-controls="itech_main_menu"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="icon-left" />
              <span className="icon-right" />
            </button>
          </div>

          <div className="logo">
            <Link to="/" aria-label="H.N. Khandhar Home">H.N</Link>
          </div>

          <div className="nav-right-part nav-right-part-mobile">
            <button
              type="button"
              className="menubar border-0 bg-transparent p-0"
              aria-label="Open firm information drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <img src="/assets/img/icon/11.svg" alt="" width={24} height={24} />
            </button>
          </div>

          <div
            className={`collapse navbar-collapse ${menuOpen ? "sopen show" : ""}`}
            id="itech_main_menu"
          >
            <ul className="navbar-nav menu-open text-lg-end">
              <li>
                <NavLink to="/" end className={({ isActive }) => (isActive ? "hn-nav-active" : "")}>
                  HOME
                </NavLink>
              </li>

              <li className={`menu-item-has-children ${servicesOpen ? "hn-submenu-open" : ""}`}>
                <div className="hn-service-nav-row">
                  <NavLink
                    to="/service"
                    className={isServiceActive ? "hn-nav-active" : ""}
                  >
                    SERVICE
                  </NavLink>
                  <button
                    type="button"
                    className="hn-submenu-toggle d-lg-none"
                    aria-label="Toggle services submenu"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((prev) => !prev)}
                  >
                    <i className={`fas fa-chevron-${servicesOpen ? "up" : "down"}`} />
                  </button>
                </div>
                <ul className={`sub-menu ${servicesOpen ? "show-mobile" : ""}`}>
                  {SERVICE_LINKS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) => (isActive ? "hn-sub-active" : "")}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>

              <li>
                <NavLink to="/about" className={({ isActive }) => (isActive ? "hn-nav-active" : "")}>
                  ABOUT US
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className={({ isActive }) => (isActive ? "hn-nav-active" : "")}>
                  CONTACT US
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="nav-right-part nav-right-part-desktop align-self-center">
            <button
              type="button"
              className="menubar border-0 bg-transparent p-0"
              id="navigation-button"
              aria-label="Open side menu"
              onClick={() => setDrawerOpen(true)}
            >
              <img src="/assets/img/icon/11.svg" alt="" width={24} height={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Slide-out Quick Info Drawer (only mounted when open so no focusable elements live inside aria-hidden) */}
      {drawerOpen && (
        <>
          <div
            className="hn-drawer-backdrop open"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="hn-drawer open"
            role="dialog"
            aria-modal="true"
            aria-label="Firm information and quick navigation"
          >
            <div className="hn-drawer-header">
              <h2 className="h4 mb-0">H.N. Khandhar</h2>
              <button
                type="button"
                className="hn-drawer-close"
                aria-label="Close side menu"
                onClick={() => setDrawerOpen(false)}
              >
                <i className="fas fa-times" aria-hidden="true" />
              </button>
            </div>

            <p className="hn-drawer-desc">
              Professional Accounting, GST, Income Tax, TDS, TCS, PAN, TAN and Home Loan
              consultancy services in Porbandar, Gujarat.
            </p>

            <div className="hn-drawer-section">
              <h3 className="hn-drawer-heading">Our Services</h3>
              <ul className="hn-drawer-links">
                {SERVICE_LINKS.filter((s) => s.to !== "/service").map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>
                      <i className="fas fa-arrow-right me-2" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hn-drawer-section">
              <h3 className="hn-drawer-heading">Contact Details</h3>
              <p className="mb-2">
                <i className="fas fa-location-dot me-2 hn-accent-icon" aria-hidden="true" />
                Shop No. 17, First Floor, Hotel Indraprasth, Porbandar, Gujarat - 360575, India.
              </p>
              <p className="mb-2">
                <i className="fas fa-phone me-2 hn-accent-icon" aria-hidden="true" />
                <a href="tel:+919624454507">+91 96244 54507</a>
              </p>
              <p className="mb-2">
                <i className="fas fa-envelope me-2 hn-accent-icon" aria-hidden="true" />
                <a href="mailto:hemendrakhandhar@gmail.com">hemendrakhandhar@gmail.com</a>
              </p>
              <p className="mb-0">
                <i className="fas fa-clock me-2 hn-accent-icon" aria-hidden="true" />
                Mon–Sat: 10:00 AM – 8:00 PM
              </p>
            </div>

            <div className="hn-drawer-actions">
              <Link to="/contact" className="btn btn-black border-radius w-100 mb-2">
                Book Consultation
              </Link>
              <Link to="/admin" className="btn btn-outline-dark border-radius w-100">
                Admin Portal
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Header;
