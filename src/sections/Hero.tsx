import AsciiCanvas from '../components/AsciiCanvas';
import { heroConfig, navigationConfig } from '../config';

export default function Hero() {
  const notes = heroConfig.supportingNotes.slice(0, 3);
  const hasHeroContent =
    navigationConfig.brandName ||
    navigationConfig.links.length > 0 ||
    heroConfig.eyebrow ||
    heroConfig.titleLines.length > 0 ||
    heroConfig.leadText ||
    notes.length > 0;

  if (!hasHeroContent) {
    return null;
  }

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '40%',
          minWidth: '320px',
          background: '#000',
          overflow: 'hidden',
        }}
      >
        {/* Hero Title */}
        <div
          style={{
            position: 'absolute',
            left: '40px',
            right: '24px',
            top: '22vh',
            zIndex: 10,
            width: 'calc(100% - 64px)',
            maxWidth: 'none',
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '11px',
              fontWeight: 400,
              lineHeight: 1.6,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.42)',
              margin: '0 0 22px 0',
            }}
          >
            {heroConfig.eyebrow}
          </p>
          <h1
            style={{
              fontFamily: "'Geist Pixel', monospace",
              fontSize: 'clamp(44px, 5.6vw, 82px)',
              fontWeight: 400,
              lineHeight: 0.96,
              color: '#fff',
              textTransform: 'uppercase',
              margin: 0,
              textWrap: 'balance',
              letterSpacing: '0.015em',
            }}
          >
            {heroConfig.titleLines.map((line, index) => (
              <span key={`${line}-${index}`}>
                {line}
                {index < heroConfig.titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <div
            style={{
              position: 'relative',
              marginTop: '54px',
              width: '100%',
              height: '430px',
            }}
          >
            {[
              {
                text: heroConfig.leadText,
                left: '0px',
                top: '0px',
                transform: 'none',
              },
              {
                text: notes[0] ?? '',
                left: 'auto',
                right: '40px',
                top: '96px',
                transform: 'none',
              },
              {
                text: notes[1] ?? '',
                left: '46%',
                top: '208px',
                transform: 'translateX(-50%)',
              },
              {
                text: notes[2] ?? '',
                left: '68%',
                top: '320px',
                transform: 'translateX(-50%)',
              },
            ].filter((item) => item.text).map((item) => (
              <p
                key={item.text}
                style={{
                  position: 'absolute',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: 1.95,
                  color: 'rgba(255,255,255,0.56)',
                  margin: 0,
                  width: '34ch',
                  left: item.left,
                  right: item.right,
                  top: item.top,
                  transform: item.transform,
                }}
              >
                {item.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          width: '60%',
          background: '#000',
          overflow: 'hidden',
        }}
      >
        <AsciiCanvas />
      </div>
    </section>
  );
}
