import React, { useState, useEffect } from 'react';
import Envelope from './components/Envelope';
import InvitationCard from './components/InvitationCard';
import CustomizerDrawer from './components/CustomizerDrawer';
import AdminLoginModal from './components/AdminLoginModal';
import MusicPlayer from './components/MusicPlayer';
import { Sparkles, Edit3, LogOut, Lock } from 'lucide-react';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Admin login state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('wedding_admin_logged_in') === 'true';
  });

  // Default blank data template
  const defaultBlankData = {
    brideName: '',
    groomName: '',
    brideParents: '',
    groomParents: '',
    eventDateTime: '2026-09-15T19:30',
    eventDateFormatted: '',
    eventTimeFormatted: '',
    venueName: '',
    venueAddress: '',
    mapUrl: 'https://maps.google.com',
    invitationQuote: 'Hayatımızın en özel gününde siz değerli dostlarımızı aramızda görmekten mutluluk duyarız.',
    theme: 'rose',
    couplePhotoUrl: '/wedding_couple.jpg',
    galleryImages: ['/wedding_couple.jpg', '/wedding_venue.jpg', '/wedding_couple.jpg', '/wedding_venue.jpg'],
    adminPin: '1234'
  };

  const demoData = {
    brideName: 'Elif',
    groomName: 'Burak',
    brideParents: 'Ayşe & Mehmet Yılmaz',
    groomParents: 'Fatma & Ali Kaya',
    eventDateTime: '2026-09-15T19:30',
    eventDateFormatted: '15 Eylül 2026, Salı',
    eventTimeFormatted: '19:30',
    venueName: 'Secret Garden Kır Bahçesi',
    venueAddress: 'Sahil Caddesi No: 42, Yeşilköy / İstanbul',
    mapUrl: 'https://maps.google.com',
    invitationQuote: 'Bir ömür boyu sürecek mutluluğumuza adım atarken sizleri de yanımızda görmekten onur duyarız.',
    theme: 'rose',
    couplePhotoUrl: '/wedding_couple.jpg',
    galleryImages: ['/wedding_couple.jpg', '/wedding_venue.jpg', '/wedding_couple.jpg', '/wedding_venue.jpg'],
    adminPin: '1234'
  };

  // Saved invitation data
  const [invitationData, setInvitationData] = useState(() => {
    const saved = localStorage.getItem('wedding_invitation_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.galleryImages) {
          parsed.galleryImages = defaultBlankData.galleryImages;
        }
        if (!parsed.adminPin) {
          parsed.adminPin = '1234';
        }
        return parsed;
      } catch (e) {
        return defaultBlankData;
      }
    }
    return defaultBlankData;
  });

  // Saved guest messages list
  const [guestMessages, setGuestMessages] = useState(() => {
    const savedMsg = localStorage.getItem('wedding_guest_messages');
    if (savedMsg) {
      try {
        return JSON.parse(savedMsg);
      } catch (e) {
        return [
          { id: 1, name: 'Ayşe & Mehmet', text: 'Ömür boyu mutluluklar dileriz! Harika bir çift oldunuz 🤍' },
          { id: 2, name: 'Caner Bey', text: 'Düğününüzü heyecanla bekliyoruz, sevgilerle!' }
        ];
      }
    }
    return [
      { id: 1, name: 'Ayşe & Mehmet', text: 'Ömür boyu mutluluklar dileriz! Harika bir çift oldunuz 🤍' },
      { id: 2, name: 'Caner Bey', text: 'Düğününüzü heyecanla bekliyoruz, sevgilerle!' }
    ];
  });

  // Save invitation data to localStorage
  useEffect(() => {
    localStorage.setItem('wedding_invitation_data', JSON.stringify(invitationData));
    document.documentElement.setAttribute('data-theme', invitationData.theme || 'rose');
  }, [invitationData]);

  // Save guest messages to localStorage
  useEffect(() => {
    localStorage.setItem('wedding_guest_messages', JSON.stringify(guestMessages));
  }, [guestMessages]);

  const handleChangeData = (field, value) => {
    setInvitationData((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetBlank = () => {
    setInvitationData(defaultBlankData);
  };

  const handleLoadDemo = () => {
    setInvitationData(demoData);
  };

  const handleResetPinToDefault = () => {
    setInvitationData((prev) => ({ ...prev, adminPin: '1234' }));
  };

  const handleAddGuestMessage = (newMsg) => {
    setGuestMessages((prev) => [
      { id: Date.now(), ...newMsg },
      ...prev
    ]);
  };

  const handleDeleteGuestMessage = (idToDelete) => {
    setGuestMessages((prev) => prev.filter(m => m.id !== idToDelete));
  };

  const handleLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('wedding_admin_logged_in', 'true');
    setIsAdminModalOpen(false);
    setIsCustomizerOpen(true);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('wedding_admin_logged_in');
    setIsCustomizerOpen(false);
  };

  return (
    <div className="app-root">
      {/* Admin Status Banner (Only visible to logged in Admin) */}
      {isEnvelopeOpen && isAdminLoggedIn && (
        <div style={{
          background: 'var(--primary-accent)',
          color: '#ffffff',
          padding: '0.5rem 1rem',
          textAlign: 'center',
          fontSize: '0.85rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Sparkles size={16} />
            <span>Yönetici Oturumu Açık - Davetiyeniz Düzenlenebilir Moddadır</span>
          </div>
          <button 
            onClick={() => setIsCustomizerOpen(true)}
            style={{
              background: '#ffffff',
              color: 'var(--primary-accent)',
              border: 'none',
              borderRadius: '12px',
              padding: '0.25rem 0.65rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            <Edit3 size={14} /> Bilgileri & Fotoğrafları Düzenle
          </button>
          <button 
            onClick={handleLogout}
            style={{
              background: 'rgba(0,0,0,0.2)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '0.25rem 0.65rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            <LogOut size={14} /> Çıkış Yap
          </button>
        </div>
      )}

      {/* 3D Envelope Opening Screen */}
      <Envelope 
        isOpen={isEnvelopeOpen} 
        onOpen={() => setIsEnvelopeOpen(true)}
        data={invitationData}
      />

      {/* Main Invitation Card Content (Public Guest View) */}
      <InvitationCard 
        data={invitationData}
        onReopenEnvelope={() => setIsEnvelopeOpen(false)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        guestMessages={guestMessages}
        onAddGuestMessage={handleAddGuestMessage}
        onDeleteGuestMessage={handleDeleteGuestMessage}
      />

      {/* Floating Controls */}
      {isEnvelopeOpen && (
        <MusicPlayer 
          onOpenCustomizer={() => setIsCustomizerOpen(true)}
          onReopenEnvelope={() => setIsEnvelopeOpen(false)}
          isAdminLoggedIn={isAdminLoggedIn}
        />
      )}

      {/* Admin Login Modal */}
      <AdminLoginModal 
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        currentPin={invitationData.adminPin}
        onResetPinToDefault={handleResetPinToDefault}
      />

      {/* Customizer Drawer (Only accessible by Admin) */}
      <CustomizerDrawer 
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        data={invitationData}
        onChangeData={handleChangeData}
        onResetBlank={handleResetBlank}
        onLoadDemo={handleLoadDemo}
        onLogout={handleLogout}
      />
    </div>
  );
}
