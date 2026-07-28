import React, { useState } from 'react';
import { Heart, Calendar, Clock, MapPin, Share2, Music, Sparkles, Navigation, Phone, ExternalLink, Image as ImageIcon, Lock } from 'lucide-react';
import Countdown from './Countdown';
import RsvpForm from './RsvpForm';
import Guestbook from './Guestbook';

export default function InvitationCard({ 
  data, 
  onReopenEnvelope, 
  onOpenCustomizer, 
  onOpenAdminModal, 
  isAdminLoggedIn,
  guestMessages,
  onAddGuestMessage,
  onDeleteGuestMessage
}) {
  const [copied, setCopied] = useState(false);
  const [activeGalleryImg, setActiveGalleryImg] = useState(null);

  const brideName = data.brideName || '[Gelin Adı]';
  const groomName = data.groomName || '[Damat Adı]';
  const brideParents = data.brideParents || '[Gelin Anne & Baba Adı]';
  const groomParents = data.groomParents || '[Damat Anne & Baba Adı]';
  const eventDateFormatted = data.eventDateFormatted || '[Düğün Tarihi - Örn: 15 Eylül 2026]';
  const eventTimeFormatted = data.eventTimeFormatted || '[Düğün Saati - Örn: 19:30]';
  const venueName = data.venueName || '[Mekan Adı]';
  const venueAddress = data.venueAddress || '[Açık Adres Bilgisi]';
  const invitationQuote = data.invitationQuote || 'Hayatımızın en özel gününde siz değerli dostlarımızı aramızda görmekten mutluluk duyarız.';
  const couplePhotoUrl = data.couplePhotoUrl || '/wedding_couple.jpg';

  const galleryImages = (data.galleryImages && data.galleryImages.length > 0) 
    ? data.galleryImages 
    : [couplePhotoUrl, '/wedding_venue.jpg', couplePhotoUrl, '/wedding_venue.jpg'];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${brideName} & ${groomName} Düğün Davetiyesi`,
        text: `Sizleri de aramızda görmekten mutluluk duyarız!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const scheduleItems = [
    { time: '18:30', title: 'Karşılama & Kokteyl', icon: '🍸' },
    { time: '19:30', title: 'Nikah Merasimi', icon: '💍' },
    { time: '20:30', title: 'Yemek & Canlı Müzik', icon: '🍽️' },
    { time: '22:30', title: 'Pasta Kesimi & Eğlence', icon: '🎂' },
  ];

  return (
    <div style={{ paddingBottom: '5rem' }}>
      {/* Container Card */}
      <div className="glass-card gold-border-box" style={{ maxWidth: '750px', margin: '2rem auto', padding: '3rem 1.5rem', textAlign: 'center' }}>
        
        {/* Header Ribbon / Monogram */}
        <div style={{ margin: '0 auto 1.5rem auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            border: '2px solid var(--border-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: 700,
            color: 'var(--primary-accent)',
            boxShadow: '0 0 15px var(--gold-glow)'
          }}>
            {brideName.charAt(0)} & {groomName.charAt(0)}
          </div>
          <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '2rem', color: 'var(--primary-accent)', marginTop: '0.5rem' }}>
            Biz Evleniyoruz
          </span>
        </div>

        {/* Couple Names */}
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '1px', lineHeight: 1.2 }}>
          {brideName}
        </h1>
        <div style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '2.5rem', color: 'var(--primary-accent)', margin: '0.2rem 0' }}>
          &
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '1px', lineHeight: 1.2 }}>
          {groomName}
        </h1>

        {/* Invitation Quote */}
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontStyle: 'italic', color: 'var(--text-muted)', maxW: '520px', margin: '1.8rem auto' }}>
          "{invitationQuote}"
        </p>

        {/* Couple Image Frame */}
        <div style={{ margin: '2rem auto', maxWidth: '380px', borderRadius: '20px', overflow: 'hidden', border: '2px solid var(--border-gold)', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }}>
          <img 
            src={couplePhotoUrl} 
            alt="Gelin & Damat" 
            style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'; }}
          />
        </div>

        {/* Parents Names */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', margin: '2.5rem 0', padding: '1.5rem 0', borderTop: '1px dashed var(--border-gold)', borderBottom: '1px dashed var(--border-gold)' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-gold)', fontWeight: 600 }}>
              Gelin Ailesi
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
              {brideParents}
            </p>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-gold)', fontWeight: 600 }}>
              Damat Ailesi
            </span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
              {groomParents}
            </p>
          </div>
        </div>

        {/* Countdown Section */}
        <div style={{ margin: '3rem 0' }}>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary-accent)', fontWeight: 600 }}>
            Büyük Günü Beklerken
          </span>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginTop: '0.3rem' }}>
            Geri Sayım
          </h3>
          <Countdown targetDate={data.eventDateTime} />
        </div>

        {/* Date & Time Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '2.5rem 0' }}>
          <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <Calendar size={28} color="var(--primary-accent)" style={{ margin: '0 auto 0.5rem auto' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>TARİH</span>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
              {eventDateFormatted}
            </h4>
          </div>
          <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <Clock size={28} color="var(--primary-accent)" style={{ margin: '0 auto 0.5rem auto' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>SAAT</span>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
              {eventTimeFormatted}
            </h4>
          </div>
        </div>

        {/* Program Akışı (Timeline) */}
        <div style={{ margin: '3.5rem 0' }}>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary-accent)', fontWeight: 600 }}>
            Düğün Akışı
          </span>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginTop: '0.3rem', marginBottom: '1.5rem' }}>
            Program Detayları
          </h3>

          <div className="timeline">
            {scheduleItems.map((item, idx) => (
              <div key={idx} className="timeline-item" style={{ textAlign: 'left' }}>
                <div className="timeline-dot"></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                  <div>
                    <span style={{ fontWeight: 700, color: 'var(--primary-accent)', fontSize: '0.9rem' }}>{item.time}</span>
                    <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-main)' }}>{item.title}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mekan & Harita Entegrasyonu */}
        <div style={{ margin: '3.5rem 0', padding: '2rem 1.25rem', borderRadius: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-gold)' }}>
          <MapPin size={36} color="var(--primary-accent)" style={{ margin: '0 auto 0.5rem auto' }} />
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-gold)', fontWeight: 600 }}>
            DÜĞÜN MEKANI
          </span>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginTop: '0.3rem', color: 'var(--text-main)' }}>
            {venueName}
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '480px', margin: '0.5rem auto 1.5rem auto' }}>
            {venueAddress}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <a 
              href={data.mapUrl || "https://maps.google.com"} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <Navigation size={18} />
              Google Haritalar'da Aç
            </a>
            <button className="btn-outline" onClick={handleShare}>
              <Share2 size={18} />
              {copied ? 'Link Kopyalandı!' : 'Davetiyeyi Paylaş'}
            </button>
          </div>
        </div>

        {/* Fotoğraf Galerisi (Karelerle Biz - Yönetici Tarafından Düzenlenebilir) */}
        <div style={{ margin: '3.5rem 0' }}>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary-accent)', fontWeight: 600 }}>
            Karelerle Biz
          </span>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginTop: '0.3rem', marginBottom: '1.5rem' }}>
            Fotoğraf Galerisi
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
            {galleryImages.map((url, i) => (
              <div 
                key={i} 
                style={{ height: '140px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-gold)', cursor: 'pointer' }}
                onClick={() => setActiveGalleryImg(url)}
              >
                <img 
                  src={url} 
                  alt={`Galeri ${i}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'; }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* RSVP Form */}
        <div style={{ margin: '3.5rem 0' }}>
          <RsvpForm />
        </div>

        {/* Guestbook / Anı Defteri & Dilekler (Alt Kısımda) */}
        <div style={{ margin: '3.5rem 0' }}>
          <Guestbook 
            messages={guestMessages}
            onAddMessage={onAddGuestMessage}
            onDeleteMessage={onDeleteGuestMessage}
            isAdminLoggedIn={isAdminLoggedIn}
          />
        </div>

        {/* Footer */}
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border-gold)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <p style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '1.8rem', color: 'var(--primary-accent)' }}>
            Teşekkür Ederiz
          </p>
          <p style={{ marginTop: '0.5rem' }}>{brideName} & {groomName}</p>

          {/* Admin Login Link */}
          <div style={{ marginTop: '2rem' }}>
            {isAdminLoggedIn ? (
              <button 
                onClick={onOpenCustomizer}
                className="btn-outline" 
                style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', borderRadius: '15px' }}
              >
                ⚙️ Yönetici Paneli Açık
              </button>
            ) : (
              <button 
                onClick={onOpenAdminModal}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  opacity: 0.7
                }}
              >
                <Lock size={12} /> Yönetici Girişi
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeGalleryImg && (
        <div 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
          onClick={() => setActiveGalleryImg(null)}
        >
          <img src={activeGalleryImg} alt="Lightbox" style={{ maxWidth: '90%', maxHeight: '90%', borderRadius: '12px', border: '2px solid var(--border-gold)' }} />
        </div>
      )}
    </div>
  );
}
