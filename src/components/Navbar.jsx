import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

/* ── Inline SVG Icons for mobile bottom nav ── */
const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
  </svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const PenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" 
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
    <path d="M19 10v2a7 7 0 01-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);

export default function Navbar() {
  const { pathname } = useLocation();
  const is = (p) => pathname === p || pathname === p + '/';

  // Hide top nav on scroll down, show on scroll up (desktop only)
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastScroll = 0;
    const onScroll = () => {
      const current = window.scrollY;
      setHidden(current > 100 && current > lastScroll);
      lastScroll = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [
    { to: '/', label: 'Overview', Icon: HomeIcon, active: is('/') },
    { to: '/projects', label: 'Projects', Icon: CodeIcon, active: is('/projects') },
    { to: '/video', label: 'Video', Icon: MicIcon, active: is('/video') },
    { to: '/blog/ms-reflection', label: 'Reflection', Icon: PenIcon, active: pathname.includes('ms-reflection') },
    { to: '/about', label: 'About Me', Icon: BriefcaseIcon, active: is('/about') },
  ];

  return (
    <>
      {/* ── DESKTOP TOP NAV ── */}
      <nav className={`navbar-top ${hidden ? 'navbar-top--hidden' : ''}`}>
        <Link to="/" className="nav-logo">SK.</Link>
        <div className="nav-links-desktop">
          {items.map(({ to, label }) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
          <Link to="/speaking">Talks</Link>
        </div>
      </nav>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="navbar-bottom">
        {items.map(({ to, label, Icon, active }) => (
          <Link key={to} to={to} className={`bottom-nav-item ${active ? 'bottom-nav-item--active' : ''}`}>
            <Icon />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
