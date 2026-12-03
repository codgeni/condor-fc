"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1080) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <header className="header">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="logo" onClick={handleNavClick}>
          <img src="/condor_logo_transparent.png" alt="Condor FC Logo" />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="mobile-menu-btn btn-outline"
          style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Ouvrir le menu"
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>

        {/* Navigation */}
        <nav className={`nav ${mobileMenuOpen ? 'mobile-nav-active' : 'desktop-nav'}`}>
          <Link href="/" onClick={handleNavClick}>Accueil</Link>
          <Link href="/news" onClick={handleNavClick}>Actualités</Link>
          <Link href="/teams" onClick={handleNavClick}>Équipes</Link>
          <Link href="/stages" onClick={handleNavClick}>Stages</Link>
          <Link href="/tv" onClick={handleNavClick}>Condor TV</Link>
          <Link href="/club" onClick={handleNavClick}>L&apos;Académie</Link>
          <Link href="/shop" onClick={handleNavClick}>Boutique</Link>
          {mobileMenuOpen && (
            <Link href="/contact" onClick={handleNavClick} style={{ color: 'var(--clr-primary)' }}>
              Inscription
            </Link>
          )}
        </nav>

        <div className="header-actions desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Link href="/contact" className="btn btn-primary" onClick={handleNavClick}>
            Inscription
          </Link>
        </div>
      </div>
    </header>
  );
}
