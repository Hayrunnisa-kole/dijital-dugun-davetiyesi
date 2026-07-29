import React, { useState, useEffect } from 'react';
import DynamicThemeEnvelope from './components/DynamicThemeEnvelope';
import InvitationCard from './components/InvitationCard';
import CustomizerDrawer from './components/CustomizerDrawer';
import AdminLoginModal from './components/AdminLoginModal';
import MusicPlayer from './components/MusicPlayer';
import FloatingActions from './components/FloatingActions';

const STORAGE_KEY = 'wedding_invitation_data_v2';
const GUESTBOOK_STORAGE_KEY = 'wedding_guestbook_messages_v1';
const ADMIN_AUTH_KEY = 'wedding_admin_auth_status';

const INITIAL_DATA = {
  brideName: 'Hayrunnisa',
  groomName: 'Ahmet',
  brideParents: 'Ayşe & Mehmet Köle',
  groomParents: 'Fatma & Ali Yılmaz',
  eventDateTime: '2026-09-15T19:30',
  eventDateFormatted: '15 Eylül 2026',
  eventTimeFormatted: '19:30',
  venueName: 'Saray Wedding & Event Hall',
  venueAddress: 'Çankaya Mah. Atatürk Bulvarı No:142, Çankaya / Ankara',
  mapUrl: 'https://maps.google.com/?q=Saray+Wedding+Hall+Ankara',
  invitationQuote: 'Hayatımızın en güzel ve anlamlı gününde, bir ömür boyu sürecek mutluluğumuza adım atarken siz değerli sevdiklerimizi yanımızda görmekten onur duyarız.',
  theme: 'burgundy-wax', // Default to Theme 1
  audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-waltz-113540.mp3',
  couplePhotoUrl: '/wedding_couple.jpg',
  galleryImages: [
    '/wedding_couple.jpg',
    '/wedding_venue.jpg',
    '/wedding_couple.jpg',
    '/wedding_venue.jpg'
  ],
  scheduleItems: [
    { time: '18:30', title: 'Karşılama & Kokteyl', icon: '🍸' },
    { time: '19:30', title: 'Nikah Merasimi', icon: '💍' },
    { time: '20:30', title: 'Yemek & Canlı Müzik', icon: '🍽️' },
    { time: '22:30', title: 'Pasta Kesimi & Eğlence', icon: '🎂' }
  ]
};

const INITIAL_MESSAGES = [
  {
    id: 1,
    name: 'Zeynep & Emre Demir',
    message: 'Canım çiftimiz, ömür boyu mutluluklar dileriz! Orada olmak için sabırsızlanıyoruz. ❤️',
    date: '10.07.2026'
  },
  {
    id: 2,
    name: 'Mustafa Hoca',
    message: 'Tebrik ederim, iki cihanda saadetler temenni ediyorum.',
    date: '11.07.2026'
  }
];

export default function App() {
  const [invitationData, setInvitationData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.theme === 'blue-double-seal') {
          parsed.theme = 'burgundy-wax';
        }
        return { ...INITIAL_DATA, ...parsed };
      }
    } catch (e) {
      console.error('LocalStorage parse error:', e);
    }
    return INITIAL_DATA;
  });

  const [guestMessages, setGuestMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_MESSAGES;
  });

  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  });

  // Dynamic Theme Data Attribute
  useEffect(() => {
    const activeTheme = invitationData.theme === 'blue-double-seal' ? 'burgundy-wax' : (invitationData.theme || 'burgundy-wax');
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(invitationData));
    } catch (e) {}
  }, [invitationData]);

  // Persist Guestbook
  useEffect(() => {
    try {
      localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(guestMessages));
    } catch (e) {}
  }, [guestMessages]);

  const handleUpdateData = (newData) => {
    setInvitationData(prev => ({ ...prev, ...newData }));
  };

  const handleAddGuestMessage = (msg) => {
    const newMessage = {
      id: Date.now(),
      name: msg.name,
      message: msg.message || msg.text,
      date: new Date().toLocaleDateString('tr-TR')
    };
    setGuestMessages(prev => [newMessage, ...prev]);
  };

  const handleDeleteGuestMessage = (id) => {
    setGuestMessages(prev => prev.filter(m => m.id !== id));
  };

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    setIsAdminModalOpen(false);
    setIsCustomizerOpen(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem(ADMIN_AUTH_KEY);
    setIsCustomizerOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Dynamic Interactive Theme Envelope Entrance */}
      <DynamicThemeEnvelope 
        isOpen={isEnvelopeOpen}
        onOpen={() => setIsEnvelopeOpen(true)}
        data={invitationData}
      />

      {/* Main Website Invitation Content */}
      <main>
        <InvitationCard 
          data={invitationData}
          onOpenCustomizer={() => {
            if (isAdminLoggedIn) {
              setIsCustomizerOpen(true);
            } else {
              setIsAdminModalOpen(true);
            }
          }}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
          isAdminLoggedIn={isAdminLoggedIn}
          guestMessages={guestMessages}
          onAddGuestMessage={handleAddGuestMessage}
          onDeleteGuestMessage={handleDeleteGuestMessage}
        />
      </main>

      {/* Persistent Audio Player */}
      <MusicPlayer audioUrl={invitationData.audioUrl} />

      {/* Floating Action Buttons */}
      <FloatingActions 
        onReplayEnvelope={() => setIsEnvelopeOpen(false)}
        onOpenCustomizer={() => {
          if (isAdminLoggedIn) {
            setIsCustomizerOpen(true);
          } else {
            setIsAdminModalOpen(true);
          }
        }}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      {/* Admin Panel Customizer Drawer */}
      <CustomizerDrawer 
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        data={invitationData}
        onUpdate={handleUpdateData}
        onLogout={handleAdminLogout}
      />

      {/* Admin Login Modal */}
      <AdminLoginModal 
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLoginSuccess={handleAdminLogin}
      />
    </div>
  );
}
