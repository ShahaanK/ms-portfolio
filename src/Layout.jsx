import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function GATracker() {
  const location = useLocation();
  useEffect(() => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'page_view', { page_path: location.pathname });
  }, [location]);
  return null;
}

export default function Layout() {
  return (
    <>
      <GATracker />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
