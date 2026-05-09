import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contactConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!contactConfig.sectionLabel) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        background: '#000',
        color: '#fff',
        padding: '120px 40px',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <h3
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '17.5px',
          fontWeight: 400,
          lineHeight: '20px',
          textTransform: 'uppercase',
          color: '#fff',
          margin: '0 0 48px 0',
          alignSelf: 'flex-start',
        }}
      >
        {contactConfig.sectionLabel}
      </h3>

      <div
        ref={contentRef}
        style={{
          width: '100%',
          maxWidth: '800px',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          border: '1px solid rgba(255,255,255,0.2)',
          padding: '48px',
          position: 'relative',
        }}
      >
        {contactConfig.statusText && (
          <div
            style={{
              position: 'absolute',
              top: '-10px',
              left: '24px',
              background: '#000',
              padding: '0 10px',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '12px',
              fontWeight: 400,
              color: '#fff',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#fff',
                display: 'inline-block',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            {contactConfig.statusText}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {contactConfig.links.map((link, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '12px',
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                {link.label}
              </span>
              <a 
                href={link.href}
                target={link.href.startsWith('mailto:') ? '_self' : '_blank'}
                rel={link.href.startsWith('mailto:') ? '' : 'noreferrer'}
                style={{
                  fontFamily: "'Geist Pixel', 'Inter', sans-serif",
                  fontSize: '32px',
                  color: '#fff',
                  textDecoration: 'none',
                  transition: 'color 0.2s, opacity 0.2s',
                  wordBreak: 'break-word',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = '#ccc';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = '#fff';
                }}
              >
                {link.value}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
