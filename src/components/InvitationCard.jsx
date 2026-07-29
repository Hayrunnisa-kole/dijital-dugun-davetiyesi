import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Share2, Navigation, Lock } from 'lucide-react';
import Countdown from './Countdown';
import RsvpForm from './RsvpForm';
import Guestbook from './Guestbook';

export default function InvitationCard({ 
  data, 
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
  const isGoldScrollTheme = data.theme === 'gold-scroll';
  const isBurgundyTheme = !isGoldScrollTheme;
  const brideInitialSource = (data.brideName || 'Gelin').trim();
  const groomInitialSource = (data.groomName || 'Damat').trim();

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

  const scheduleItems = (data.scheduleItems && data.scheduleItems.length > 0)
    ? data.scheduleItems
    : [
        { time: '18:30', title: 'Karşılama & Kokteyl', icon: '🍸' },
        { time: '19:30', title: 'Nikah Merasimi', icon: '💍' },
        { time: '20:30', title: 'Yemek & Canlı Müzik', icon: '🍽️' },
        { time: '22:30', title: 'Pasta Kesimi & Eğlence', icon: '🎂' },
      ];

  return (
    <div style={{ paddingBottom: '3rem', paddingTop: '0.25rem' }}>
      {/* Main Container Card */}
      <div 
        className={isGoldScrollTheme ? "wedding-card gold-border-box" : "glass-card gold-border-box"} 
        style={{ 
          maxWidth: '850px', 
          margin: '0.25rem auto', 
          padding: '2.5rem 1.5rem', 
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Sol Üst Tarih Metni (Görseldeki Gibi Tema 2 İçin) */}
        {isGoldScrollTheme && (
          <div className="card-date">{eventDateFormatted}</div>
        )}

        {/* Vintage Botanical Branch Corner Accents for Theme 1 */}
        {isBurgundyTheme && (
          <>
            <svg className="vintage-botanical-branch-left" viewBox="0 0 100 100" fill="none" stroke="#9e2a2b">
              <path d="M10 90 Q30 60 40 10 Q50 30 70 40 Q40 50 30 90 Z" fill="#9e2a2b" opacity="0.15" />
              <circle cx="40" cy="10" r="5" fill="#9e2a2b" opacity="0.3" />
              <circle cx="70" cy="40" r="4" fill="#9e2a2b" opacity="0.3" />
            </svg>
            <svg className="vintage-botanical-branch-right" viewBox="0 0 100 100" fill="none" stroke="#9e2a2b">
              <path d="M10 90 Q30 60 40 10 Q50 30 70 40 Q40 50 30 90 Z" fill="#9e2a2b" opacity="0.15" />
              <circle cx="40" cy="10" r="5" fill="#9e2a2b" opacity="0.3" />
              <circle cx="70" cy="40" r="4" fill="#9e2a2b" opacity="0.3" />
            </svg>
          </>
        )}

        {/* Theme 2 Direct Unmodified User SVG Code */}
        {isGoldScrollTheme && (
          <>
            {/* 1. Sol Taraf Orkide / Çiçek Grubu */}
            <svg className="botanical-illustration illustration-left" viewBox="0 0 340 440" fill="none" stroke="#C3A66B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 40 440 C 60 380 90 320 180 250 M 10 410 C 60 380 120 370 190 385 M 20 440 C 80 410 130 420 170 435" stroke="#BA9C5C" strokeWidth="1.2"/>
              
              <g transform="translate(100, 310)">
                <path d="M0,0 Q-25,-30 -45,-10 Q-55,20 -20,30 Q10,35 0,0 Z" />
                <path d="M0,0 Q30,-25 45,5 Q40,35 0,30 Z" />
                <path d="M-20,-25 Q0,-55 25,-40 Q35,-15 0,0 Z" />
                <path d="M-10,0 Q-25,-15 -35,-5" strokeWidth="0.7" opacity="0.7"/>
                <path d="M0,-10 Q0,-35 15,-30" strokeWidth="0.7" opacity="0.7"/>
                <path d="M10,5 Q25,-10 32,5" strokeWidth="0.7" opacity="0.7"/>
                <circle cx="-2" cy="-2" r="6" fill="#FFF6DE" stroke="#A88B4B" strokeWidth="1"/>
              </g>

              <g transform="translate(150, 230)">
                <path d="M0,0 Q-35,-25 -45,0 Q-40,35 -10,35 Q15,25 0,0 Z" />
                <path d="M0,0 Q35,-30 50,0 Q45,35 10,30 Z" />
                <path d="M-15,-20 Q5,-60 30,-35 Q30,-5 0,0 Z" />
                <path d="M-30,10 Q-15,45 15,40" strokeWidth="0.8"/>
                <path d="M-5,-5 Q-20,-20 -30,-5" strokeWidth="0.7" opacity="0.7"/>
                <path d="M5,-5 Q20,-20 30,-5" strokeWidth="0.7" opacity="0.7"/>
                <circle cx="0" cy="0" r="7" fill="#FFF6DE" stroke="#A88B4B" strokeWidth="1.1"/>
              </g>

              <g transform="translate(200, 140)">
                <path d="M0,0 Q-30,-30 -40,-5 Q-35,30 -5,25 Z" />
                <path d="M0,0 Q30,-30 45,-5 Q40,30 5,25 Z" strokeWidth="1.2"/>
                <path d="M-10,-15 Q0,-50 20,-35 Q25,-10 0,0 Z" />
                <circle cx="0" cy="-2" r="6" fill="#FFF6DE" stroke="#A88B4B"/>
              </g>

              <g transform="translate(235, 70)">
                <path d="M0,0 Q-20,-20 -25,0 Q-20,20 0,15 Z" />
                <path d="M0,0 Q20,-20 25,0 Q20,20 0,15 Z" />
                <path d="M-5,-10 Q0,-30 15,-20 Q15,0 0,0 Z" />
                <circle cx="0" cy="0" r="4" fill="#FFF6DE"/>
              </g>
            </svg>

            {/* 2. Sol Alt Küçük Üçlü Çiçek Demeti */}
            <svg className="botanical-illustration illustration-bottom-center" viewBox="0 0 160 160" fill="none" stroke="#A37C44" strokeWidth="1.1" strokeLinecap="round">
              <path d="M 60 160 L 50 110 M 80 160 L 80 120 M 100 160 L 115 115" strokeWidth="1.3"/>
              
              <g transform="translate(50, 105)">
                <path d="M0,0 Q-15,-15 -20,0 Q-15,15 0,0 M0,0 Q-10,-25 5,-20 Q10,-5 0,0 M0,0 Q15,-15 15,5 Q0,15 0,0 M0,0 Q10,20 -10,20 Q-15,5 0,0 M0,0 Q-20,10 -20,-10 Q-5,-15 0,0"/>
                <circle cx="0" cy="0" r="3" fill="#A37C44"/>
              </g>

              <g transform="translate(80, 115)">
                <path d="M0,0 Q-15,-15 -20,0 Q-15,15 0,0 M0,0 Q-10,-25 5,-20 Q10,-5 0,0 M0,0 Q15,-15 15,5 Q0,15 0,0 M0,0 Q10,20 -10,20 Q-15,5 0,0 M0,0 Q-20,10 -20,-10 Q-5,-15 0,0"/>
                <circle cx="0" cy="0" r="3" fill="#A37C44"/>
              </g>

              <g transform="translate(120, 110)">
                <path d="M0,0 Q-15,-15 -20,0 Q-15,15 0,0 M0,0 Q-10,-25 5,-20 Q10,-5 0,0 M0,0 Q15,-15 15,5 Q0,15 0,0 M0,0 Q10,20 -10,20 Q-15,5 0,0 M0,0 Q-20,10 -20,-10 Q-5,-15 0,0"/>
                <circle cx="0" cy="0" r="3" fill="#A37C44"/>
              </g>
            </svg>

            {/* 3. Sağ Taraf Büyük Yapraklı Bitki */}
            <svg className="botanical-illustration illustration-right" viewBox="0 0 320 400" fill="none" stroke="#C3A66B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 310 380 Q 250 280 200 180 Q 180 140 160 100" strokeWidth="1.4"/>
              
              <g>
                <path d="M 230 320 Q 120 310 80 280 Q 140 220 230 250 Z" />
                <path d="M 230 320 Q 160 275 80 280" strokeWidth="1.3"/>
                <path d="M 190 300 Q 160 270 140 260 M 160 285 Q 130 255 110 248 M 130 275 Q 100 250 90 240" strokeWidth="0.7" opacity="0.7"/>
                <path d="M 200 310 Q 170 300 150 305 M 170 295 Q 140 290 120 292 M 130 285 Q 100 280 85 282" strokeWidth="0.7" opacity="0.7"/>
              </g>

              <g>
                <path d="M 200 230 Q 110 180 105 130 Q 180 100 230 160 Z" />
                <path d="M 200 230 Q 155 160 105 130" strokeWidth="1.3"/>
                <path d="M 180 210 Q 140 170 120 145 M 160 185 Q 130 150 115 135" strokeWidth="0.7" opacity="0.7"/>
                <path d="M 185 215 Q 160 190 145 185 M 165 190 Q 140 165 130 160" strokeWidth="0.7" opacity="0.7"/>
              </g>

              <g>
                <path d="M 240 160 Q 280 80 230 40 Q 180 80 200 150 Z" />
                <path d="M 200 150 Q 220 95 230 40" strokeWidth="1.2"/>
              </g>
            </svg>

            {/* 4. Sağ Üst Sarkan Çiçek Dalı */}
            <svg className="botanical-illustration illustration-top-right" viewBox="0 0 260 180" fill="none" stroke="#C3A66B" strokeWidth="1.1" strokeLinecap="round">
              <path d="M 260 0 C 200 30 130 60 70 30" strokeWidth="1.3"/>
              <path d="M 180 25 C 160 50 140 80 130 110"/>
              <path d="M 130 45 C 100 80 80 120 60 150"/>

              <g transform="translate(130, 110)">
                <circle cx="-5" cy="5" r="3"/><circle cx="5" cy="8" r="3"/><circle cx="0" cy="15" r="3.5"/>
                <circle cx="-10" cy="18" r="2.5"/><circle cx="8" cy="22" r="3"/>
              </g>
              <g transform="translate(60, 150)">
                <circle cx="-5" cy="5" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="2" cy="14" r="3.5"/>
                <circle cx="-8" cy="15" r="2.5"/>
              </g>
              <g transform="translate(200, 35)">
                <circle cx="-5" cy="5" r="3"/><circle cx="5" cy="8" r="3"/><circle cx="0" cy="15" r="3"/>
              </g>
            </svg>
          </>
        )}

        {/* Header Monogram / Title */}
        {!isGoldScrollTheme && (
          <div style={{ margin: '0 auto 1rem auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ 
              width: '68px', 
              height: '68px', 
              borderRadius: '50%', 
              border: '2px dashed var(--border-gold)',
              outline: '3px solid var(--primary-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--primary-accent)',
              background: 'var(--bg-card)',
              boxShadow: '0 0 15px var(--gold-glow)'
            }}>
              {brideInitialSource.charAt(0) || 'G'} & {groomInitialSource.charAt(0) || 'D'}
            </div>

            <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '2.2rem', color: 'var(--primary-accent)', marginTop: '0.4rem' }}>
              Biz Evleniyoruz
            </span>
          </div>
        )}

        {/* Couple Names */}
        <div style={{ zIndex: 2, position: 'relative', marginTop: isGoldScrollTheme ? '3.5rem' : '0' }}>
          <h1 
            style={{ 
              fontFamily: 'var(--font-calligraphy)', 
              fontSize: 'clamp(2.8rem, 7vw, 4.5rem)', 
              fontWeight: 700, 
              color: isGoldScrollTheme ? '#4a2410' : 'var(--text-main)', 
              lineHeight: 1.1 
            }}
          >
            {brideName}
          </h1>
          <div style={{ 
            fontFamily: 'var(--font-calligraphy)', 
            fontSize: '2.8rem', 
            color: isGoldScrollTheme ? '#4a2410' : 'var(--primary-accent)', 
            margin: '0.1rem 0' 
          }}>
            &
          </div>
          <h1 
            style={{ 
              fontFamily: 'var(--font-calligraphy)', 
              fontSize: 'clamp(2.8rem, 7vw, 4.5rem)', 
              fontWeight: 700, 
              color: isGoldScrollTheme ? '#4a2410' : 'var(--text-main)', 
              lineHeight: 1.1 
            }}
          >
            {groomName}
          </h1>
        </div>

        {/* Invitation Quote */}
        <div style={{ margin: '1.75rem 0', padding: '0 1rem', zIndex: 2, position: 'relative' }}>
          <p style={{ 
            fontFamily: 'var(--font-serif)', 
            fontSize: '1.2rem', 
            fontStyle: 'italic', 
            color: 'var(--text-main)', 
            lineHeight: '1.7',
            maxWidth: '550px',
            margin: '0 auto',
            fontWeight: 600
          }}>
            "{invitationQuote}"
          </p>
        </div>

        {/* Family Details */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '1.5rem', 
          margin: '1.75rem 0',
          padding: '1.25rem',
          background: 'rgba(0,0,0,0.02)',
          borderRadius: '12px',
          border: '1px solid var(--border-gold)',
          zIndex: 2,
          position: 'relative'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-gold)', fontWeight: 700 }}>
              Gelin Ailesi
            </span>
            <p style={{ fontWeight: 700, marginTop: '0.2rem', color: 'var(--text-main)' }}>{brideParents}</p>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-gold)', fontWeight: 700 }}>
              Damat Ailesi
            </span>
            <p style={{ fontWeight: 700, marginTop: '0.2rem', color: 'var(--text-main)' }}>{groomParents}</p>
          </div>
        </div>

        {/* Main Photo Banner */}
        <div style={{ margin: '2rem 0', position: 'relative', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', zIndex: 2 }}>
          <img 
            src={couplePhotoUrl} 
            alt={`${brideName} & ${groomName}`} 
            style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', display: 'block' }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)'
          }} />
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem', color: '#ffffff', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
            <h3 style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '2.2rem' }}>
              {brideName} & {groomName}
            </h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{eventDateFormatted}</p>
          </div>
        </div>

        {/* Countdown Timer */}
        <div style={{ zIndex: 2, position: 'relative' }}>
          <div style={{ marginBottom: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-accent)' }}>
            <Clock size={18} />
            <span style={{ fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.85rem' }}>
              Büyük Güne Kalan Süre
            </span>
          </div>
          <Countdown targetDate={data.eventDateTime} />
        </div>

        {/* Date & Location Box */}
        <div style={{ 
          margin: '2rem 0', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '1.25rem',
          zIndex: 2,
          position: 'relative'
        }}>
          {/* Date Card */}
          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--border-gold)' }}>
            <Calendar size={28} color="var(--primary-accent)" style={{ margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--text-main)' }}>Tarih & Saat</h4>
            <p style={{ fontWeight: 700, marginTop: '0.4rem', color: 'var(--primary-accent)' }}>{eventDateFormatted}</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem', fontWeight: 600 }}>Saat: {eventTimeFormatted}</p>
          </div>

          {/* Venue Card */}
          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--border-gold)' }}>
            <MapPin size={28} color="var(--primary-accent)" style={{ margin: '0 auto 0.75rem auto' }} />
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--text-main)' }}>Düğün Mekanı</h4>
            <p style={{ fontWeight: 700, marginTop: '0.4rem', color: 'var(--primary-accent)' }}>{venueName}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem', fontWeight: 600 }}>{venueAddress}</p>
          </div>
        </div>

        {/* Map Link */}
        {data.mapUrl && (
          <div style={{ marginBottom: '2rem', zIndex: 2, position: 'relative' }}>
            <a 
              href={data.mapUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-gold"
            >
              <Navigation size={18} />
              Google Maps ile Yol Tarifi Al
            </a>
          </div>
        )}

        {/* Timeline Schedule */}
        <div style={{ margin: '2.5rem 0', textAlign: 'left', zIndex: 2, position: 'relative' }}>
          <h3 className="gold-text-gradient" style={{ fontFamily: 'var(--font-heading)', textAlign: 'center', fontSize: '1.5rem', marginBottom: '1.5rem', display: 'block' }}>
            Düğün Akış Programı
          </h3>
          <div className="timeline">
            {scheduleItems.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot" />
                <div style={{ background: 'var(--bg-card)', padding: '0.85rem 1.25rem', borderRadius: '10px', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-accent)' }}>{item.time}</span>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.1rem' }}>{item.title}</h5>
                  </div>
                  <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery (Karelerle Biz) */}
        <div style={{ margin: '2.5rem 0', zIndex: 2, position: 'relative' }}>
          <h3 className="gold-text-gradient" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            Karelerle Biz
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem', fontWeight: 600 }}>
            Mutluluğumuza tanıklık eden özel karelerimiz
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
            {galleryImages.map((url, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveGalleryImg(url)}
                style={{ 
                  aspectRatio: '1', 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  cursor: 'pointer',
                  border: '1px solid var(--border-gold)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                  transition: 'transform 0.2s ease'
                }}
              >
                <img 
                  src={url} 
                  alt={`Galeri ${idx + 1}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* RSVP Form */}
        <div style={{ margin: '2.5rem 0', zIndex: 2, position: 'relative' }}>
          <RsvpForm />
        </div>

        {/* Guestbook (Anı ve Dilekler) */}
        <div style={{ margin: '2.5rem 0', zIndex: 2, position: 'relative' }}>
          <Guestbook 
            messages={guestMessages}
            onAddMessage={onAddGuestMessage}
            onDeleteMessage={onDeleteGuestMessage}
            isAdminLoggedIn={isAdminLoggedIn}
          />
        </div>

        {/* Share Button */}
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem', zIndex: 2, position: 'relative' }}>
          <button className="btn-outline" onClick={handleShare}>
            <Share2 size={16} style={{ marginRight: '0.5rem', display: 'inline-block', verticalAlign: 'middle' }} />
            {copied ? 'Link Kopyalandı!' : 'Davetiyeyi Paylaş'}
          </button>
        </div>

        {/* Footer Credit & Admin Login Link */}
        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-gold)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 2, position: 'relative' }}>
          <div style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: '0.75rem', 
            letterSpacing: '1.5px', 
            color: 'var(--primary-accent)', 
            opacity: 0.9, 
            textTransform: 'uppercase' 
          }}>
            Design by Hayrunnisa Köle
          </div>

          <div style={{ marginTop: '0.5rem' }}>
            {!isAdminLoggedIn ? (
              <button 
                onClick={onOpenAdminModal}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  textDecoration: 'underline',
                  fontWeight: 600
                }}
              >
                <Lock size={12} /> Yönetici Girişi Yap (Bilgileri Düzenle)
              </button>
            ) : (
              <button 
                onClick={onOpenCustomizer}
                style={{
                  background: 'var(--primary-accent)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '0.35rem 0.9rem',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  fontWeight: 700
                }}
              >
                Yönetici Paneli (Düzenle)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeGalleryImg && (
        <div 
          onClick={() => setActiveGalleryImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 3000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            backdropFilter: 'blur(5px)'
          }}
        >
          <img 
            src={activeGalleryImg} 
            alt="Büyük Görsel" 
            style={{ maxWidth: '90%', maxHeight: '90vh', borderRadius: '12px', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }} 
          />
        </div>
      )}
    </div>
  );
}
