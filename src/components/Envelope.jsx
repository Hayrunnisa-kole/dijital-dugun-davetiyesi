import React, { useState } from 'react';
import { Mail, Sparkles, Heart } from 'lucide-react';
import { startAudio } from './AudioSynthesizer';

export default function Envelope({ isOpen, onOpen, data }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleSealClick = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    startAudio();

    // Burst petals effect on seal click
    createPetalBurst();

    setTimeout(() => {
      onOpen();
    }, 1400);
  };

  const createPetalBurst = () => {
    for (let i = 0; i < 25; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.style.left = Math.random() * 100 + 'vw';
      petal.style.width = Math.random() * 12 + 10 + 'px';
      petal.style.height = Math.random() * 15 + 12 + 'px';
      petal.style.animationDuration = Math.random() * 3 + 3 + 's';
      petal.style.animationDelay = Math.random() * 1.5 + 's';
      document.body.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, 6000);
    }
  };

  const brideName = data.brideName || 'Gelin';
  const groomName = data.groomName || 'Damat';
  const initials = `${brideName.trim().charAt(0) || 'G'} & ${groomName.trim().charAt(0) || 'D'}`;

  // Continuous abstract background petals
  const abstractPetals = Array.from({ length: 14 }).map((_, i) => ({
    id: i,
    left: `${(i * 7 + 3) % 100}%`,
    width: `${(i % 4) * 4 + 12}px`,
    height: `${(i % 4) * 5 + 15}px`,
    duration: `${(i % 5) * 2 + 7}s`,
    delay: `${(i % 6) * 1.2}s`
  }));

  return (
    <div className={`envelope-screen ${isOpen ? 'opened' : ''}`}>
      {/* Abstract Floating Background Petals/Leaves */}
      {abstractPetals.map((p) => (
        <div
          key={p.id}
          className="abstract-petal"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.duration,
            animationDelay: p.delay
          }}
        />
      ))}

      <div className="text-center mb-6 animate-fade-in" style={{ zIndex: 5 }}>
        <span style={{ fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--primary-accent)', fontWeight: 600 }}>
          Özel Dijital Davetiye
        </span>
        <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '0.3rem', fontSize: '1.6rem' }}>
          Sayın Davetlimiz
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
          Davetiyenizi açmak için aşağıdaki altın mühüre dokunun
        </p>
      </div>

      <div className={`envelope-container ${isOpening ? 'opening' : ''}`} onClick={handleSealClick} style={{ zIndex: 5 }}>
        <div className="envelope-body">
          <div className="envelope-flap-top"></div>
          
          <div className="envelope-inner-card">
            <Heart size={28} color="var(--primary-accent)" style={{ margin: '0 auto 0.5rem auto' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
              {brideName || 'Gelin'} & {groomName || 'Damat'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-gold)', marginTop: '0.3rem' }}>
              {data.eventDateFormatted || 'Düğün Davetiyesi'}
            </p>
          </div>

          <div className="envelope-pocket"></div>

          <div className="wax-seal" title="Davetiyeyi Aç">
            <div className="wax-seal-inner">
              {initials}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', zIndex: 5 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-accent)', fontSize: '0.85rem' }}>
          <Sparkles size={16} />
          <span>Sesli & Dokunmatik İnteraktif Davetiye</span>
        </div>
        <div style={{ 
          marginTop: '0.4rem', 
          fontFamily: 'var(--font-heading)', 
          fontSize: '0.75rem', 
          letterSpacing: '1.5px', 
          color: 'var(--primary-accent)', 
          opacity: 0.85, 
          textTransform: 'uppercase' 
        }}>
          Design by Hayrunnisa Köle
        </div>
      </div>
    </div>
  );
}
