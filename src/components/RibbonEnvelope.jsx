import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { startAudio } from './AudioSynthesizer';

export default function RibbonEnvelope({ isOpen, onOpen, data }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    startAudio();

    // Petals effect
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
  const initials = `${brideName.trim().charAt(0) || 'G'}${groomName.trim().charAt(0) || 'D'}`;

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
    <div className={`envelope-screen ${isOpen ? 'opened' : ''}`} style={{ background: '#fbf8f3' }}>
      {/* Abstract Floating Petals */}
      {abstractPetals.map((p) => (
        <div
          key={p.id}
          className="abstract-petal"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.duration,
            animationDelay: p.delay,
            background: 'linear-gradient(135deg, rgba(118, 138, 155, 0.3), rgba(212, 175, 55, 0.2))'
          }}
        />
      ))}

      <div className="text-center mb-6 animate-fade-in" style={{ zIndex: 5 }}>
        <span style={{ fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#6d8294', fontWeight: 600 }}>
          Özel Dijital Davetiye
        </span>
        <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '0.3rem', fontSize: '1.6rem', color: '#34424e' }}>
          Sayın Davetlimiz
        </h2>
        <p style={{ color: '#788896', fontSize: '0.9rem', marginTop: '0.2rem' }}>
          Davetiyenizi açmak için aşağıdaki kurdeleye dokunun
        </p>
      </div>

      {/* 3D Gatefold Ribbon Envelope Container */}
      <div className={`gatefold-container ${isOpening ? 'opening' : ''}`} onClick={handleOpenClick} style={{ zIndex: 5 }}>
        {/* Gatefold Left Door */}
        <div className="gatefold-door door-left">
          <div className="botanical-leaves top-left"></div>
          <div className="botanical-leaves bottom-left"></div>
        </div>

        {/* Gatefold Right Door */}
        <div className="gatefold-door door-right">
          <div className="botanical-leaves top-right"></div>
          <div className="botanical-leaves bottom-right"></div>
        </div>

        {/* Inner Preview Card */}
        <div className="gatefold-inner-card">
          <div className="scallop-monogram">
            {initials}
          </div>
          <h3 style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '2rem', color: '#6d8294', marginTop: '0.5rem' }}>
            {brideName} & {groomName}
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#788896', marginTop: '0.2rem' }}>
            {data.eventDateFormatted || 'Düğün Davetiyesi'}
          </p>
        </div>

        {/* Powder Blue Horizontal Ribbon with Bow & Heart Seal */}
        <div className="powder-blue-ribbon">
          <div className="ribbon-bow-left"></div>
          <div className="ribbon-heart-seal">
            <Heart size={20} color="#ffffff" fill="#ffffff" />
          </div>
          <div className="ribbon-bow-right"></div>
        </div>

        {/* Brand signature at bottom */}
        <div className="gatefold-brand">
          <span>AnısalQR</span>
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', zIndex: 5 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6d8294', fontSize: '0.85rem' }}>
          <Sparkles size={16} />
          <span>Sesli & Dokunmatik İnteraktif Davetiye</span>
        </div>
        <div style={{ 
          marginTop: '0.4rem', 
          fontFamily: 'var(--font-heading)', 
          fontSize: '0.75rem', 
          letterSpacing: '1.5px', 
          color: '#6d8294', 
          opacity: 0.85, 
          textTransform: 'uppercase' 
        }}>
          Design by Hayrunnisa Köle
        </div>
      </div>
    </div>
  );
}
