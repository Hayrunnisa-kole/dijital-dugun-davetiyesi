import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';
import { startAudio } from './AudioSynthesizer';

export default function Theme1BurgundyWax({ isOpen, onOpen, data }) {
  const [isOpening, setIsOpening] = useState(false);

  const safeData = data || {};
  const brideName = safeData.brideName || 'Gelin';
  const groomName = safeData.groomName || 'Damat';
  
  const brideInitial = brideName.trim().charAt(0).toUpperCase() || 'H';
  const groomInitial = groomName.trim().charAt(0).toUpperCase() || 'A';
  const initials = `${brideInitial} & ${groomInitial}`;

  const handleSealClick = (e) => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    startAudio();

    // Fire Gold Sparkles & Confetti Fireworks!
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 90,
      spread: 90,
      origin: { x, y },
      colors: ['#9e2a2b', '#bf953f', '#fcf6ba', '#ffffff']
    });

    setTimeout(() => {
      onOpen();
    }, 1500);
  };

  // Render background petals ONLY on the opening screen before envelope opens!
  const bgPetals = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    left: `${(i * 6 + 2) % 100}%`,
    width: `${(i % 4) * 4 + 14}px`,
    height: `${(i % 4) * 5 + 16}px`,
    duration: `${(i % 5) * 2 + 6}s`,
    delay: `${(i % 6) * 1.1}s`
  }));

  return (
    <div className={`envelope-screen ${isOpen ? 'opened' : ''}`} style={{ background: '#1f050b' }}>
      {/* Background Burgundy Petals (Only visible while opening screen is active) */}
      {!isOpen && bgPetals.map((p) => (
        <div
          key={p.id}
          className="burgundy-petal"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.duration,
            animationDelay: p.delay
          }}
        />
      ))}

      {/* Tri-Fold Burgundy Envelope */}
      <div 
        className={`burgundy-envelope-container ${isOpening ? 'opening' : ''}`}
        onClick={handleSealClick}
        style={{ zIndex: 5 }}
      >
        <div className="burgundy-envelope-body">
          {/* 180 Degree Triangular Top Flap */}
          <div className="burgundy-top-flap"></div>

          {/* Inner White Zoom-in Card */}
          <div className="burgundy-inner-card">
            <Heart size={28} color="#9e2a2b" style={{ margin: '0 auto 0.4rem auto' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.7rem', color: '#1f050b', fontWeight: 800 }}>
              {brideName} & {groomName}
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#9e2a2b', fontWeight: 700, marginTop: '0.2rem' }}>
              {safeData.eventDateFormatted || 'Düğün Davetiyesi'}
            </p>
          </div>

          <div className="burgundy-pocket"></div>

          {/* Wax Seal with Gold Glow */}
          <div className="burgundy-wax-seal" title="Dokun & Aç">
            <div className="seal-halves" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>
              {initials}
            </div>
          </div>
        </div>
      </div>

      <div 
        className="click-callout" 
        onClick={handleSealClick} 
        style={{ cursor: 'pointer', zIndex: 5, background: 'rgba(255,255,255,0.15)', color: '#ffffff', borderColor: '#e6b89c', marginTop: '1.5rem' }}
      >
        <Sparkles size={18} />
        <span>Mühüre Dokunun & Açın 💌</span>
      </div>

      <div style={{ marginTop: '1.2rem', textAlign: 'center', zIndex: 5 }}>
        <div style={{ 
          fontFamily: 'var(--font-heading)', 
          fontSize: '0.75rem', 
          letterSpacing: '1.5px', 
          color: '#e6b89c', 
          opacity: 0.9, 
          textTransform: 'uppercase' 
        }}>
          Design by Hayrunnisa Köle
        </div>
      </div>
    </div>
  );
}
