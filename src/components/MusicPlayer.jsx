import React, { useState } from 'react';
import { Music, Sliders, Mail } from 'lucide-react';
import { toggleRomanticAudio } from './AudioSynthesizer';

export default function MusicPlayer({ onOpenCustomizer, onReopenEnvelope, isAdminLoggedIn }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleMusic = () => {
    toggleRomanticAudio((newState) => {
      setIsPlaying(newState);
    });
  };

  return (
    <div className="floating-bar">
      <button 
        className="floating-btn" 
        onClick={handleToggleMusic}
        title={isPlaying ? "Müziği Durdur" : "Müziği Çal"}
        style={{ 
          background: isPlaying ? 'var(--primary-accent)' : 'var(--bg-card)', 
          color: isPlaying ? '#ffffff' : 'var(--primary-accent)' 
        }}
      >
        <Music size={22} className={isPlaying ? 'animate-bounce' : ''} />
      </button>

      {/* Only show Edit customizer button to logged in Admin! */}
      {isAdminLoggedIn && (
        <button 
          className="floating-btn" 
          onClick={onOpenCustomizer}
          title="Davetiye Bilgilerini Düzenle (Yönetici)"
          style={{ background: 'var(--primary-accent)', color: '#ffffff' }}
        >
          <Sliders size={22} />
        </button>
      )}

      <button 
        className="floating-btn" 
        onClick={onReopenEnvelope}
        title="Zarfı Yeniden Kapat / Test Et"
      >
        <Mail size={22} />
      </button>
    </div>
  );
}
