import './App.css';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import Admin from './Pages/Admin';
import Header from './Common/Header';
import Footer from './Common/Footer';
import WhatsAppButton from './Common/WhatsAppButton';
import Home from './Pages/Home';
import Service from './Pages/Service';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Servicepan from './Pages/Servicepan';
import Incometax from './Pages/Incomtax';
import Gst from './Pages/Gst';
import Tds from './Pages/Tds';
import Tan from './Pages/Tan';
import Homeloan from './Pages/Homelone';
import Accounting from './Pages/Accounting';

const PAGE_TITLES = {
  '/': 'H.N. Khandhar — Accounting, GST & Income Tax Services',
  '/about': 'About Us — H.N. Khandhar',
  '/service': 'Our Services — H.N. Khandhar',
  '/accounting': 'Accounting Services — H.N. Khandhar',
  '/incometax': 'Income Tax Services — H.N. Khandhar',
  '/gst': 'GST Registration & Return Services — H.N. Khandhar',
  '/tds': 'TDS & TCS Services — H.N. Khandhar',
  '/tan': 'TAN Registration Services — H.N. Khandhar',
  '/servicepan': 'PAN Card Services — H.N. Khandhar',
  '/homeloan': 'Home Loan Consultancy — H.N. Khandhar',
  '/contact': 'Contact Us — H.N. Khandhar',
  '/admin': 'Admin Portal — H.N. Khandhar',
};

function RouteManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES['/'];

    // Update canonical URL per route (keep root canonical for unknown paths)
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && PAGE_TITLES[pathname]) {
      canonical.setAttribute('href', `https://hn-khandhar-web.onrender.com${pathname}`);
    }

    // Prevent search engines from indexing the admin login/dashboard page
    let robots = document.querySelector('meta[name="robots"]');
    if (pathname.startsWith('/admin')) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.setAttribute('name', 'robots');
        document.head.appendChild(robots);
      }
      robots.setAttribute('content', 'noindex, nofollow');
    } else if (robots) {
      robots.remove();
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      <RouteManager />
      {!isAdmin && <Header />}

      {isAdmin ? (
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      ) : (
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/service" element={<Service />} />
            <Route path="/servicedetails" element={<Navigate to="/service" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/servicepan" element={<Servicepan />} />
            <Route path="/incometax" element={<Incometax />} />
            <Route path="/gst" element={<Gst />} />
            <Route path="/tds" element={<Tds />} />
            <Route path="/tan" element={<Tan />} />
            <Route path="/homeloan" element={<Homeloan />} />
            <Route path="/homelone" element={<Navigate to="/homeloan" replace />} />
            <Route path="/accounting" element={<Accounting />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      )}

      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppButton />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
