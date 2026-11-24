"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { verifyAdminStatus } from '@/lib/adminAuth';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async (token?: string) => {
      if (!token) {
        setIsAdmin(false);
        return;
      }
      const admin = await verifyAdminStatus(token);
      setIsAdmin(admin);
    };

    // Check if there is an active session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.access_token) {
        checkAdmin(session.access_token);
      } else {
        setIsAdmin(false);
      }
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.access_token) {
        checkAdmin(session.access_token);
      } else {
        setIsAdmin(false);
      }
    });

    // Automatically close mobile menu if resized back to desktop
    const handleResize = () => {
      if (window.innerWidth > 1080) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      subscription.unsubscribe();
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

  if (pathname?.startsWith('/maintenance')) {
    return null;
  }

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
            <>
              {user ? (
                <>
                  <Link href={isAdmin ? '/admin' : '/login'} onClick={handleNavClick} style={{ color: 'var(--clr-primary)' }}>
                    {isAdmin ? 'Admin' : 'Mon Espace'}
                  </Link>
                  <button 
                    onClick={async () => {
                      handleNavClick();
                      await supabase.auth.signOut();
                      window.location.href = '/';
                    }}
                    style={{ background: 'transparent', border: 'none', color: 'var(--clr-primary)', cursor: 'pointer', textAlign: 'left', padding: '10px 15px', fontSize: '1.1rem', fontFamily: 'inherit', fontWeight: 'bold' }}
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <Link href="/login" onClick={handleNavClick} style={{ color: 'var(--clr-primary)' }}>Connexion</Link>
              )}
            </>
          )}
        </nav>
        
        <div className="header-actions desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {user ? (
            <>
              <Link 
                href={isAdmin ? '/admin' : '/login'} 
                className="btn btn-primary"
                onClick={handleNavClick}
              >
                {isAdmin ? 'Admin' : 'Mon Espace'}
              </Link>
              <button 
                onClick={async () => {
                  await supabase.auth.signOut();
                  window.location.href = '/';
                }}
                className="btn btn-outline"
                style={{ background: 'transparent', color: 'white', borderColor: '#444', padding: '8px 16px', fontSize: '0.9rem', cursor: 'pointer' }}
              >
                Déconnexion
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary" onClick={handleNavClick}>Connexion</Link>
          )}
        </div>
      </div>
    </header>
  );
}
