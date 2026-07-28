import React, { useState } from 'react';
import { X, RefreshCw, Trash2, Sparkles, Lock, LogOut, Plus, Image as ImageIcon } from 'lucide-react';

export default function CustomizerDrawer({ 
  isOpen, 
  onClose, 
  data, 
  onChangeData, 
  onResetBlank, 
  onLoadDemo, 
  onLogout 
}) {
  const [activeTab, setActiveTab] = useState('couple');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  if (!isOpen) return null;

  const galleryImages = data.galleryImages || [];

  const handleAddPhoto = () => {
    if (!newPhotoUrl.trim()) return;
    const updated = [...galleryImages, newPhotoUrl.trim()];
    onChangeData('galleryImages', updated);
    setNewPhotoUrl('');
  };

  const handleRemovePhoto = (index) => {
    const updated = galleryImages.filter((_, i) => i !== index);
    onChangeData('galleryImages', updated);
  };

  return (
    <div className={`customizer-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="customizer-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="customizer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} color="var(--primary-accent)" />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>Yönetici Düzenleme Paneli</h3>
          </div>
          <button className="floating-btn" style={{ width: '36px', height: '36px' }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="customizer-tabs">
          <button 
            className={`tab-btn ${activeTab === 'couple' ? 'active' : ''}`} 
            onClick={() => setActiveTab('couple')}
          >
            💍 Kişiler
          </button>
          <button 
            className={`tab-btn ${activeTab === 'date' ? 'active' : ''}`} 
            onClick={() => setActiveTab('date')}
          >
            📅 Tarih & Saat
          </button>
          <button 
            className={`tab-btn ${activeTab === 'venue' ? 'active' : ''}`} 
            onClick={() => setActiveTab('venue')}
          >
            📍 Mekan
          </button>
          <button 
            className={`tab-btn ${activeTab === 'gallery' ? 'active' : ''}`} 
            onClick={() => setActiveTab('gallery')}
          >
            🖼️ Galeri
          </button>
          <button 
            className={`tab-btn ${activeTab === 'style' ? 'active' : ''}`} 
            onClick={() => setActiveTab('style')}
          >
            🎨 Tema & Stil
          </button>
          <button 
            className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`} 
            onClick={() => setActiveTab('security')}
          >
            🔒 Güvenlik
          </button>
        </div>

        <div className="customizer-body">
          {activeTab === 'couple' && (
            <>
              <div className="form-group">
                <label>Gelin Adı</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Gelin Adı (Boş Bırakılabilir)"
                  value={data.brideName}
                  onChange={(e) => onChangeData('brideName', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Damat Adı</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Damat Adı (Boş Bırakılabilir)"
                  value={data.groomName}
                  onChange={(e) => onChangeData('groomName', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Gelin Ailesi (Anne & Baba)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Gelin Ailesi"
                  value={data.brideParents}
                  onChange={(e) => onChangeData('brideParents', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Damat Ailesi (Anne & Baba)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Damat Ailesi"
                  value={data.groomParents}
                  onChange={(e) => onChangeData('groomParents', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Özel Davet Notu / Sözü</label>
                <textarea 
                  className="form-control" 
                  rows="3"
                  placeholder="Davet metninizi yazabilirsiniz..."
                  value={data.invitationQuote}
                  onChange={(e) => onChangeData('invitationQuote', e.target.value)}
                ></textarea>
              </div>
            </>
          )}

          {activeTab === 'date' && (
            <>
              <div className="form-group">
                <label>Düğün Tarihi & Saati (Geri Sayım İçin)</label>
                <input 
                  type="datetime-local" 
                  className="form-control" 
                  value={data.eventDateTime}
                  onChange={(e) => onChangeData('eventDateTime', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Gösterilecek Tarih Metni</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Örn: 15 Eylül 2026, Salı"
                  value={data.eventDateFormatted}
                  onChange={(e) => onChangeData('eventDateFormatted', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Gösterilecek Saat Metni</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Örn: 19:30"
                  value={data.eventTimeFormatted}
                  onChange={(e) => onChangeData('eventTimeFormatted', e.target.value)}
                />
              </div>
            </>
          )}

          {activeTab === 'venue' && (
            <>
              <div className="form-group">
                <label>Mekan Adı</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Mekan İsmi"
                  value={data.venueName}
                  onChange={(e) => onChangeData('venueName', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Açık Adres</label>
                <textarea 
                  className="form-control" 
                  rows="2"
                  placeholder="Mekan Açık Adresi"
                  value={data.venueAddress}
                  onChange={(e) => onChangeData('venueAddress', e.target.value)}
                ></textarea>
              </div>

              <div className="form-group">
                <label>Google Maps Konum Linki</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="https://maps.google.com/..."
                  value={data.mapUrl}
                  onChange={(e) => onChangeData('mapUrl', e.target.value)}
                />
              </div>
            </>
          )}

          {activeTab === 'gallery' && (
            <>
              <div className="form-group">
                <label>Fotoğraf Ekle (URL veya Resim Yolu)</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="https://... veya /wedding_couple.jpg"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                  />
                  <button className="btn-gold" style={{ padding: '0.5rem 1rem' }} onClick={handleAddPhoto}>
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Mevcut Galeri Fotoğrafları ({galleryImages.length})</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '250px', overflowY: 'auto' }}>
                  {galleryImages.map((url, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-card)', padding: '0.5rem', borderRadius: '8px', border: '1px solid var(--border-gold)' }}>
                      <img src={url} alt={`Foto ${idx}`} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                      <span style={{ fontSize: '0.8rem', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {url}
                      </span>
                      <button 
                        className="btn-outline" 
                        style={{ padding: '0.2rem 0.4rem', color: '#e63946', borderColor: '#e63946' }}
                        onClick={() => handleRemovePhoto(idx)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'style' && (
            <>
              <div className="form-group">
                <label>Renk Teması Seçimi</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.25rem' }}>
                  <button 
                    className={`btn-outline ${data.theme === 'rose' ? 'btn-gold' : ''}`}
                    onClick={() => onChangeData('theme', 'rose')}
                  >
                    🌸 Gül & Altın
                  </button>
                  <button 
                    className={`btn-outline ${data.theme === 'emerald' ? 'btn-gold' : ''}`}
                    onClick={() => onChangeData('theme', 'emerald')}
                  >
                    🌿 Zümrüt & Altın
                  </button>
                  <button 
                    className={`btn-outline ${data.theme === 'midnight' ? 'btn-gold' : ''}`}
                    onClick={() => onChangeData('theme', 'midnight')}
                  >
                    🌙 Gece Mavisi
                  </button>
                  <button 
                    className={`btn-outline ${data.theme === 'burgundy' ? 'btn-gold' : ''}`}
                    onClick={() => onChangeData('theme', 'burgundy')}
                  >
                    🍷 Mürdüm & Şampanya
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Ana Çift Fotoğrafı Görsel URL</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="/wedding_couple.jpg veya URL"
                  value={data.couplePhotoUrl}
                  onChange={(e) => onChangeData('couplePhotoUrl', e.target.value)}
                />
              </div>
            </>
          )}

          {activeTab === 'security' && (
            <>
              <div className="form-group">
                <label>Yönetici Şifresini Değiştir</label>
                <input 
                  type="password" 
                  className="form-control" 
                  placeholder="Yeni Yönetici PIN / Şifresi"
                  value={data.adminPin || '1234'}
                  onChange={(e) => onChangeData('adminPin', e.target.value)}
                />
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Yönetici panelinize sadece belirlediğiniz bu şifre ile giriş yapılabilir.
              </p>

              <button 
                className="btn-outline"
                style={{ marginTop: '1rem', color: '#e63946', borderColor: '#e63946', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                onClick={onLogout}
              >
                <LogOut size={16} />
                Yönetici Oturumunu Kapat
              </button>
            </>
          )}

          {/* Action Buttons */}
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-gold)' }}>
            <button 
              className="btn-outline" 
              style={{ color: '#e63946', borderColor: '#e63946', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              onClick={onResetBlank}
            >
              <Trash2 size={16} />
              Tüm Bilgileri Boş Bırak (Sıfırla)
            </button>
            <button 
              className="btn-outline" 
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              onClick={onLoadDemo}
            >
              <RefreshCw size={16} />
              Örnek Bilgileri Yükle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
