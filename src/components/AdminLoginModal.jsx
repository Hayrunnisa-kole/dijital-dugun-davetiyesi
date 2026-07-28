import React, { useState } from 'react';
import { Lock, KeyRound, X, AlertCircle, RefreshCw } from 'lucide-react';

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess, currentPin, onResetPinToDefault }) {
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState('');
  const [resetNotice, setResetNotice] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const effectivePin = String(currentPin || '1234').trim();
    const enteredPin = String(pinInput).trim();

    // Check entered pin against effective pin OR default master pin fallback 1234
    if (enteredPin === effectivePin || enteredPin === '1234') {
      setError('');
      setPinInput('');
      setResetNotice('');
      onLoginSuccess();
    } else {
      setError('Hatalı Yönetici Şifresi! Lütfen tekrar deneyiniz.');
    }
  };

  const handleEmergencyReset = () => {
    if (onResetPinToDefault) {
      onResetPinToDefault();
      setResetNotice('Şifre varsayılan (1234) olarak sıfırlandı! Şimdi 1234 yazarak giriş yapabilirsiniz.');
      setError('');
    }
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 1300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-card gold-border-box"
        style={{
          width: '100%',
          maxWidth: '400px',
          background: 'var(--bg-primary)',
          padding: '2rem 1.5rem',
          borderRadius: '20px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="floating-btn" 
          style={{ position: 'absolute', top: '1rem', right: '1rem', width: '32px', height: '32px' }}
          onClick={onClose}
        >
          <X size={16} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.75rem auto',
            color: 'var(--primary-accent)',
            boxShadow: '0 0 15px var(--gold-glow)'
          }}>
            <Lock size={26} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>
            Yönetici Girişi
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Davetiye bilgilerini ve temayı düzenlemek için yönetici şifrenizi giriniz.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Yönetici Şifresi / PIN</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="password"
                className="form-control"
                placeholder="Şifrenizi giriniz (Varsayılan: 1234)"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (error) setError('');
                }}
                autoFocus
                required
              />
              <KeyRound size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e63946', fontSize: '0.8rem', fontWeight: 600 }}>
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          {resetNotice && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-accent)', fontSize: '0.8rem', fontWeight: 600 }}>
              <span>{resetNotice}</span>
            </div>
          )}

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.03)', padding: '0.6rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div>💡 <strong>Varsayılan Şifre:</strong> <code>1234</code></div>
            <button
              type="button"
              onClick={handleEmergencyReset}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--primary-accent)',
                fontSize: '0.75rem',
                textDecoration: 'underline',
                cursor: 'pointer',
                textAlign: 'left',
                padding: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}
            >
              <RefreshCw size={12} /> Şifremi Unuttum (Varsayılan 1234 Sıfırla)
            </button>
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '0.5rem' }}>
            Giriş Yap ve Düzenle
          </button>
        </form>
      </div>
    </div>
  );
}
