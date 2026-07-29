import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Scroll, Heart } from 'lucide-react';
import { startAudio } from './AudioSynthesizer';

export default function Theme2GoldScroll({ isOpen, onOpen, data }) {
  const [isUnrolling, setIsUnrolling] = useState(false);

  const safeData = data || {};
  const brideName = safeData.brideName || 'Gelin';
  const groomName = safeData.groomName || 'Damat';
  
  const brideInitial = brideName.trim().charAt(0).toUpperCase() || 'H';
  const groomInitial = groomName.trim().charAt(0).toUpperCase() || 'A';
  const initials = `${brideInitial} & ${groomInitial}`;

  const handleScrollClick = (e) => {
    if (isUnrolling || isOpen) return;
    setIsUnrolling(true);
    startAudio();

    // Gold Confetti fireworks!
    confetti({
      particleCount: 75,
      spread: 85,
      colors: ['#bf953f', '#fcf6ba', '#d4af37', '#ffffff']
    });

    setTimeout(() => {
      onOpen();
    }, 1700);
  };

  // Drifting golden petals (ONLY on closed envelope screen)
  const goldPetals = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${(i * 5 + 3) % 100}%`,
    width: `${(i % 4) * 4 + 12}px`,
    height: `${(i % 4) * 5 + 14}px`,
    duration: `${(i % 5) * 2.2 + 6}s`,
    delay: `${(i % 6) * 1.1}s`
  }));

  return (
    <div className={`envelope-screen ${isOpen ? 'opened' : ''}`} style={{ background: '#faf7f0' }}>
      {/* Golden Falling Petals (Only while opening screen is active) */}
      {!isOpen && goldPetals.map((p) => (
        <div
          key={p.id}
          className="gold-petal"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.duration,
            animationDelay: p.delay
          }}
        />
      ))}

      {/* Parchment Scroll Container */}
      <div 
        className={`parchment-scroll-container ${isUnrolling ? 'unrolling' : ''}`}
        onClick={handleScrollClick}
        style={{ zIndex: 5 }}
      >
        {/* Top Scroll Cylinder Roller */}
        <div className="scroll-roller top">
          <div className="roller-handle left"></div>
          <div className="roller-bar"></div>
          <div className="roller-handle right"></div>
        </div>

        {/* Parchment Paper Sheet (Expands Vertically) */}
        <div className="parchment-sheet">
          <div className="parchment-content-inner">
            <div className="gold-scallop-monogram gold-shimmer-badge" style={{ fontSize: '1rem', width: '75px', height: '75px' }}>{initials}</div>
            
            {/* Handwriting Fountain Pen Reveal Effect */}
            <h3 className="handwriting-pen-reveal gold-shimmer-text" style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '2.6rem', marginTop: '0.5rem' }}>
              {brideName} & {groomName}
            </h3>
            
            <p className="handwriting-pen-reveal" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: '#6b635b', margin: '0.5rem 0', animationDelay: '0.8s' }}>
              "{safeData.invitationQuote || 'Bir ömür boyu sürecek mutluluğumuza adım atarken sizleri de yanımızda görmekten onur duyarız.'}"
            </p>

            <p className="handwriting-pen-reveal gold-shimmer-text" style={{ fontWeight: 700, fontSize: '0.95rem', animationDelay: '1.4s' }}>
              {safeData.eventDateFormatted || 'Düğün Davetiyesi'}
            </p>
          </div>
        </div>

        {/* Bottom Scroll Cylinder Roller */}
        <div className="scroll-roller bottom">
          <div className="roller-handle left"></div>
          <div className="roller-bar"></div>
          <div className="roller-handle right"></div>
        </div>

        {/* Golden Ribbon Tie & Seal with Shimmer Sweep */}
        <div className="gold-ribbon-tie">
          <div className="gold-ribbon-seal gold-shimmer-badge" title="Mühüre Dokun & Çöz">
            <Scroll size={22} color="#ffffff" />
          </div>
        </div>
      </div>

      <div 
        className="click-callout" 
        onClick={handleScrollClick} 
        style={{ cursor: 'pointer', zIndex: 5, background: '#ffffff', color: '#b38728', borderColor: '#b38728', marginTop: '1.5rem' }}
      >
        <Sparkles size={18} />
        <span>Parşömeni Çöz & Aç 📜</span>
      </div>

      <div style={{ marginTop: '1.2rem', textAlign: 'center', zIndex: 5 }}>
        <div style={{ 
          fontFamily: 'var(--font-heading)', 
          fontSize: '0.75rem', 
          letterSpacing: '1.5px', 
          color: '#b38728', 
          opacity: 0.85, 
          textTransform: 'uppercase' 
        }}>
          Design by Hayrunnisa Köle
        </div>
      </div>
    </div>
  );
}
