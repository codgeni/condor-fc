"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';
import { fetchSiteContent, SiteContent, DEFAULT_SITE_CONTENT } from '@/lib/dataService';

export default function Footer() {
  const pathname = usePathname();
  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  useEffect(() => {
    fetchSiteContent().then(data => {
      if (data) setSiteContent(data);
    });
  }, []);

  // Hide public footer in admin dashboard and closed site page
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/maintenance')) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <img src="/condor_logo_transparent.png" alt="Condor Ecole de Football" style={{ height: '80px', marginBottom: '1.5rem' }} />
            <p style={{ color: 'var(--clr-gray)' }}>Condor Ecole de Football - Former et éduquer les champions de demain. Fondée en Mai 2023 à Delmas, Haïti.</p>
          </div>
          <div className="footer-col">
            <h3>L&apos;Académie</h3>
            <ul className="footer-links">
              <li><Link href="/club">Histoire & Philosophie</Link></li>
              <li><Link href="/club">Palmarès</Link></li>
              <li><Link href="/teams">Nos Catégories</Link></li>
              <li><Link href="/contact">Nous Contacter</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact & Localisation</h3>
            <ul className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--clr-primary)', display: 'flex', marginTop: '4px' }}>
                  <MapPin size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--clr-gray)', fontWeight: 'bold' }}>Adresse</span>
                  <span style={{ color: 'white', fontSize: '0.9rem', lineHeight: 1.4 }}>1, entrée de Delmas 77 (à côté de BIWI), Haïti</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--clr-primary)', display: 'flex', marginTop: '4px' }}>
                  <Phone size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--clr-gray)', fontWeight: 'bold' }}>Téléphones</span>
                  <span style={{ color: 'white', fontSize: '0.9rem' }}>+509 4877 7143 / +509 5684 1605</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--clr-primary)', display: 'flex', marginTop: '4px' }}>
                  <MessageSquare size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--clr-gray)', fontWeight: 'bold' }}>WhatsApp</span>
                  <span style={{ color: 'white', fontSize: '0.9rem' }}>+509 4877 7143 / +509 3141 4270</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--clr-primary)', display: 'flex', marginTop: '4px' }}>
                  <Mail size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--clr-gray)', fontWeight: 'bold' }}>Courriel</span>
                  <a href="mailto:condorecoledefootball@gmail.com" style={{ padding: 0, color: 'var(--clr-primary)', textDecoration: 'none', fontSize: '0.9rem' }}>
                    condorecoledefootball@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Réseaux Sociaux</h3>
            <ul className="footer-links">
              <li>
                <a href={siteContent?.social_facebook || "https://www.facebook.com/share/19gLVfAm7i/?mibextid=wwXIfr"} target="_blank" rel="noopener noreferrer">
                  Facebook : Condor Edu-Sport
                </a>
              </li>
              <li>
                <a href={siteContent?.social_instagram || "https://www.instagram.com/condorecolefootball?exln=bjJua2E1dWViYjJo"} target="_blank" rel="noopener noreferrer">
                  Instagram : @condorecolefootball
                </a>
              </li>
              <li>
                <a href={siteContent?.social_tiktok || "https://www.tiktok.com/@condorhaiti?_r=1&_t=ZS-9ATAOdNenjQ"} target="_blank" rel="noopener noreferrer">
                  TikTok : @condorhaiti
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Condor Ecole de Football. Tous droits réservés.</p>
          <p style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--clr-gray)' }}>
            Développé par{' '}
            <a
              href="https://codgeni.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--clr-primary)',
                fontWeight: '600',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
            >
              CodGeni
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
