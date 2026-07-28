import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Send, Users, HeartHandshake } from 'lucide-react';

export default function RsvpForm() {
  const [formData, setFormData] = useState({
    name: '',
    attending: 'yes',
    guestCount: '1',
    hasChildren: 'no',
    note: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setSubmitted(true);

    // Fire celebratory confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="glass-card gold-border-box" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="text-center mb-6">
        <HeartHandshake size={36} color="var(--primary-accent)" style={{ margin: '0 auto 0.5rem auto' }} />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: 'var(--text-main)' }}>
          Katılım Bildirimi (LCV)
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Lütfen düğünümüzdeki yerinizi planlayabilmemiz için katılım durumunuzu bize bildirin.
        </p>
      </div>

      {submitted ? (
        <div style={{ textAlign: 'center', padding: '2rem 1rem' }} className="animate-fade-in">
          <CheckCircle2 size={54} color="var(--primary-accent)" style={{ margin: '0 auto 1rem auto' }} />
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--text-main)' }}>
            Teşekkür Ederiz!
          </h4>
          <p style={{ color: 'var(--text-gold)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
            Katılım cevabınız başarıyla iletilmiştir. En özel günümüzde sizinle birlikte olmak dileğiyle!
          </p>
          <button 
            className="btn-outline" 
            style={{ marginTop: '1.5rem' }} 
            onClick={() => setSubmitted(false)}
          >
            Yeniden Yanıtla
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div className="form-group">
            <label>Adınız ve Soyadınız *</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Adınızı giriniz" 
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Katılım Durumunuz *</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.25rem' }}>
              <button
                type="button"
                className={`btn-outline ${formData.attending === 'yes' ? 'btn-gold' : ''}`}
                style={{ padding: '0.6rem 0.5rem', fontSize: '0.85rem' }}
                onClick={() => setFormData({ ...formData, attending: 'yes' })}
              >
                🎉 Katılıyorum
              </button>
              <button
                type="button"
                className={`btn-outline ${formData.attending === 'no' ? 'btn-gold' : ''}`}
                style={{ padding: '0.6rem 0.5rem', fontSize: '0.85rem' }}
                onClick={() => setFormData({ ...formData, attending: 'no' })}
              >
                💔 Katılamıyorum
              </button>
            </div>
          </div>

          {formData.attending === 'yes' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Kişi Sayısı</label>
                <select 
                  className="form-control"
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                >
                  <option value="1">1 Kişi</option>
                  <option value="2">2 Kişi</option>
                  <option value="3">3 Kişi</option>
                  <option value="4">4+ Kişi</option>
                </select>
              </div>

              <div className="form-group">
                <label>Çocuk Var mı?</label>
                <select 
                  className="form-control"
                  value={formData.hasChildren}
                  onChange={(e) => setFormData({ ...formData, hasChildren: e.target.value })}
                >
                  <option value="no">Hayır</option>
                  <option value="yes">Evet</option>
                </select>
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Çiftimize Not / Tebrik Mesajı (Opsiyonel)</label>
            <textarea 
              className="form-control" 
              rows="3" 
              placeholder="Gelin ve Damada özel dileklerinizi yazabilirsiniz..."
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
            ></textarea>
          </div>

          <button type="submit" className="btn-gold" style={{ marginTop: '0.5rem', width: '100%' }}>
            <Send size={18} />
            Katılımı Gönder
          </button>
        </form>
      )}
    </div>
  );
}
