import type { Metadata } from 'next';
import { PowerOff } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Site Fermé — Hors Service',
  description: 'Ce site est actuellement fermé et hors service.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function MaintenancePage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at 50% 20%, #1a1a24 0%, #09090d 100%)',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2.5rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '-140px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '480px',
          height: '480px',
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.16) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <main
        style={{
          maxWidth: '580px',
          width: '100%',
          textAlign: 'center',
          background: 'rgba(18, 18, 24, 0.82)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '24px',
          padding: '3.5rem 2.2rem',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(16px)',
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            margin: '0 auto 1.5rem',
            borderRadius: '50%',
            background: 'rgba(220, 38, 38, 0.12)',
            border: '1px solid rgba(220, 38, 38, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ef4444',
          }}
        >
          <PowerOff size={32} />
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(220, 38, 38, 0.14)',
            border: '1px solid rgba(220, 38, 38, 0.35)',
            borderRadius: '999px',
            padding: '6px 16px',
            fontSize: '0.8rem',
            fontWeight: '700',
            color: '#f87171',
            marginBottom: '1.5rem',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
          }}
        >
          Site Fermé
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-heading, "Montserrat", sans-serif)',
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            fontWeight: '900',
            lineHeight: 1.15,
            margin: '0 0 1.1rem',
            color: '#ffffff',
            letterSpacing: '-0.5px',
          }}
        >
          SITE HORS SERVICE
        </h1>

        <p
          style={{
            fontSize: '1.02rem',
            lineHeight: 1.65,
            color: '#94a3b8',
            margin: '0 auto',
            maxWidth: '440px',
          }}
        >
          Ce site est actuellement fermé et n&apos;est plus accessible.
        </p>
      </main>
    </div>
  );
}
