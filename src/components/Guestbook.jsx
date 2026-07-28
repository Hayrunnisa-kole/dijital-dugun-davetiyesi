import React, { useState } from 'react';
import { MessageSquare, Heart, Plus, Trash2 } from 'lucide-react';

export default function Guestbook({ messages, onAddMessage, onDeleteMessage, isAdminLoggedIn }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    onAddMessage({ name, text });
    setName('');
    setText('');
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto' }}>
      <div className="text-center mb-6">
        <MessageSquare size={36} color="var(--primary-accent)" style={{ margin: '0 auto 0.5rem auto' }} />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: 'var(--text-main)' }}>
          Anı Defteri & Dilekler
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Çiftimiz için güzel dileklerinizi ve mesajlarınızı paylaşabilirsiniz.
        </p>
      </div>

      {/* Guest Form */}
      <form onSubmit={handleFormSubmit} className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            type="text"
            className="form-control"
            placeholder="İsminiz"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            className="form-control"
            rows="2"
            placeholder="Tebrik mesajınız..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          ></textarea>
          <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-end', padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
            <Plus size={16} />
            Mesaj Gönder
          </button>
        </div>
      </form>

      {/* Messages List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages && messages.length > 0 ? (
          messages.map((item) => (
            <div 
              key={item.id} 
              className="glass-card" 
              style={{ 
                padding: '1rem 1.25rem', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <div style={{ textAlign: 'left', flex: 1 }}>
                <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-main)', fontWeight: 600 }}>
                  {item.name}
                </h5>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {item.text}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {/* Admin Delete Button */}
                {isAdminLoggedIn && (
                  <button 
                    title="Mesajı Sil (Yönetici)"
                    className="btn-outline"
                    style={{ padding: '0.35rem 0.6rem', color: '#e63946', borderColor: '#e63946', borderRadius: '12px' }}
                    onClick={() => onDeleteMessage(item.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
            Henüz anı defterine mesaj yazılmadı. İlk mesajı siz bırakın! ✨
          </p>
        )}
      </div>
    </div>
  );
}
