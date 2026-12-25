import './App.css';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import Admin from './Pages/Admin';
import Header from './Common/Header';
import Footer from './Common/Footer';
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

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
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
      <ScrollToTop />
      {!isAdmin && <Header />}

      <Routes>
        <Route path="/admin" element={<Admin />} />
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

      {!isAdmin && <Footer />}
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
