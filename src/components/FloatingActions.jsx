import React from 'react';
import { Mail, Settings, Lock } from 'lucide-react';

export default function FloatingActions({ onReplayEnvelope, onOpenCustomizer, isAdminLoggedIn }) {
  return (
    <div className="floating-bar">
      <button 
        className="floating-btn" 
        onClick={onReplayEnvelope}
        title="Zarfi / Parşömeni Tekrar Kapat & Oynat"
      >
        <Mail size={20} />
      </button>

      <button 
        className="floating-btn" 
        onClick={onOpenCustomizer}
        title={isAdminLoggedIn ? "Yönetici Paneli (Düzenle)" : "Yönetici Girişi"}
      >
        {isAdminLoggedIn ? <Settings size={20} /> : <Lock size={18} />}
      </button>
    </div>
  );
}
