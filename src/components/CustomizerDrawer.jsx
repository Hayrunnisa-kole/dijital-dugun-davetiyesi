import React, { useState } from 'react';
import { X, Save, Palette, Layout, Type, Music, ShieldCheck, LogOut, Clock, Plus, Trash2 } from 'lucide-react';

export default function CustomizerDrawer({ isOpen, onClose, data, onUpdate, onLogout }) {
  const [activeTab, setActiveTab] = useState('theme');

  if (!isOpen) return null;

  const themes = [
    {
      id: 'burgundy-wax',
      name: 'Tema 1: Klasik Münevver',
      desc: 'Bordo Zarf & 180° Açılan Kapak',
      badge: 'Geleneksel & Asil'
    },
    {
      id: 'gold-scroll',
      name: 'Tema 2: Mühürlü Parşömen Rulosu',
      desc: 'Çift Makara Parşömen Açılışı',
      badge: 'Lüks Saray Tarzı'
    }
  ];

  const handleInputChange = (field, value) => {
    onUpdate({ [field]: value });
  };

  const scheduleItems = data.scheduleItems || [];

  const handleScheduleChange = (index, field, value) => {
    const updated = [...scheduleItems];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate({ scheduleItems: updated });
  };

  const handleAddScheduleItem = () => {
    const updated = [...scheduleItems, { time: '20:00', title: 'Yeni Etkinlik', icon: '✨' }];
    onUpdate({ scheduleItems: updated });
  };

  const handleDeleteScheduleItem = (index) => {
    const updated = scheduleItems.filter((_, i) => i !== index);
    onUpdate({ scheduleItems: updated });
  };

  return (
    <div className={`customizer-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="customizer-drawer" onClick={e => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="customizer-header">
          <div>
            <h3 style={{ fontSize: '1.1rem', color: '#0f172a', fontWeight: 700 }}>Yönetici Paneli</h3>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Davetiye İçeriği & Akış Programı</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button 
              onClick={onLogout}
              title="Çıkış Yap"
              style={{
                background: '#fee2e2',
                color: '#dc2626',
                border: 'none',
                borderRadius: '8px',
                padding: '0.4rem 0.6rem',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <LogOut size={14} /> Çıkış
            </button>
            <button 
              onClick={onClose}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Drawer Navigation Tabs */}
        <div className="customizer-tabs">
          <button 
            className={`tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
            onClick={() => setActiveTab('theme')}
          >
            <Palette size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} /> Tema Seçimi
          </button>
          <button 
            className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
            onClick={() => setActiveTab('content')}
          >
            <Type size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} /> Metinler
          </button>
          <button 
            className={`tab-btn ${activeTab === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveTab('schedule')}
          >
            <Clock size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} /> Akış Programı
          </button>
          <button 
            className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            <Layout size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} /> Detaylar
          </button>
          <button 
            className={`tab-btn ${activeTab === 'media' ? 'active' : ''}`}
            onClick={() => setActiveTab('media')}
          >
            <Music size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} /> Müzik & Görsel
          </button>
        </div>

        {/* Drawer Body */}
        <div className="customizer-body">
          {/* TAB 1: THEMES */}
          {activeTab === 'theme' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
                Davetiyeniz için kullanmak istediğiniz temanızı seçin:
              </p>
              {themes.map(t => (
                <div 
                  key={t.id}
                  className={`theme-select-card ${data.theme === t.id ? 'active-theme' : ''}`}
                  onClick={() => handleInputChange('theme', t.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{t.name}</strong>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      background: data.theme === t.id ? '#8b1e23' : '#e2e8f0', 
                      color: data.theme === t.id ? '#ffffff' : '#475569',
                      padding: '0.25rem 0.6rem', 
                      borderRadius: '12px',
                      fontWeight: 700 
                    }}>
                      {t.badge}
                    </span>
                  </div>
                  <span>{t.desc}</span>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: TEXT CONTENT */}
          {activeTab === 'content' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label>Gelin Adı</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.brideName || ''} 
                  onChange={e => handleInputChange('brideName', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Damat Adı</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.groomName || ''} 
                  onChange={e => handleInputChange('groomName', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Gelin Anne & Baba Adı</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.brideParents || ''} 
                  onChange={e => handleInputChange('brideParents', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Damat Anne & Baba Adı</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.groomParents || ''} 
                  onChange={e => handleInputChange('groomParents', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Davetiye Notu / Şiiri</label>
                <textarea 
                  rows={3}
                  className="form-control"
                  value={data.invitationQuote || ''} 
                  onChange={e => handleInputChange('invitationQuote', e.target.value)} 
                />
              </div>
            </div>
          )}

          {/* TAB 3: WEDDING SCHEDULE (AKIŞ PROGRAMI) */}
          {activeTab === 'schedule' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>
                  Düğün günü akış saatlerini ve başlıklarını düzenleyin:
                </p>
                <button 
                  onClick={handleAddScheduleItem}
                  style={{
                    background: '#8b1e23',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Plus size={14} /> Ekle
                </button>
              </div>

              {scheduleItems.map((item, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    background: '#f8fafc', 
                    padding: '0.9rem', 
                    borderRadius: '10px', 
                    border: '1px solid #cbd5e1',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.85rem', color: '#0f172a' }}>{idx + 1}. Etkinlik</strong>
                    <button 
                      onClick={() => handleDeleteScheduleItem(idx)}
                      style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }}
                      title="Sil"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 60px', gap: '0.5rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Saat</label>
                      <input 
                        type="text" 
                        className="form-control"
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
                        value={item.time || ''} 
                        onChange={e => handleScheduleChange(idx, 'time', e.target.value)} 
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Başlık</label>
                      <input 
                        type="text" 
                        className="form-control"
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
                        value={item.title || ''} 
                        onChange={e => handleScheduleChange(idx, 'title', e.target.value)} 
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>İkon</label>
                      <input 
                        type="text" 
                        className="form-control"
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem', textAlign: 'center' }}
                        value={item.icon || ''} 
                        onChange={e => handleScheduleChange(idx, 'icon', e.target.value)} 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: EVENT DETAILS */}
          {activeTab === 'details' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label>Düğün Tarihi ve Saati (ISO)</label>
                <input 
                  type="datetime-local" 
                  className="form-control"
                  value={data.eventDateTime || ''} 
                  onChange={e => handleInputChange('eventDateTime', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Tarih Metni (Örn: 15 Eylül 2026)</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.eventDateFormatted || ''} 
                  onChange={e => handleInputChange('eventDateFormatted', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Saat Metni (Örn: 19:30)</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.eventTimeFormatted || ''} 
                  onChange={e => handleInputChange('eventTimeFormatted', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Mekan Adı</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.venueName || ''} 
                  onChange={e => handleInputChange('venueName', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Mekan Açık Adresi</label>
                <textarea 
                  rows={2}
                  className="form-control"
                  value={data.venueAddress || ''} 
                  onChange={e => handleInputChange('venueAddress', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Google Maps Linki</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.mapUrl || ''} 
                  onChange={e => handleInputChange('mapUrl', e.target.value)} 
                />
              </div>
            </div>
          )}

          {/* TAB 5: MEDIA */}
          {activeTab === 'media' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label>Arka Plan Müzik URL (.mp3)</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.audioUrl || ''} 
                  onChange={e => handleInputChange('audioUrl', e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Ana Çift Fotoğraf URL</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={data.couplePhotoUrl || ''} 
                  onChange={e => handleInputChange('couplePhotoUrl', e.target.value)} 
                />
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div style={{ padding: '1.25rem 1.5rem', borderTop: '2px solid #e2e8f0', background: '#f8fafc' }}>
          <button 
            className="btn-gold" 
            style={{ width: '100%', borderRadius: '8px' }}
            onClick={onClose}
          >
            <Save size={18} /> Değişiklikleri Kaydet & Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
