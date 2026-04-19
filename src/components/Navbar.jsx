import { useState, useEffect } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Trang chủ', href: '#hero' },
  { label: 'Nghiên cứu', href: '#research' },
  { label: 'Sản phẩm', href: '#products' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Đánh giá', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar__container">
        <a href="#hero" className="navbar__logo" aria-label="SkinLab Home">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="13" stroke="#EC4899" strokeWidth="2"/>
            <circle cx="14" cy="14" r="7" fill="#EC4899" opacity="0.3"/>
            <circle cx="14" cy="14" r="3" fill="#EC4899"/>
          </svg>
          <span className="navbar__logo-text">Skin<span>Lab</span></span>
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`} role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="navbar__cta" id="navbar-cta-btn">
          Liên hệ tư vấn
        </a>

        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
