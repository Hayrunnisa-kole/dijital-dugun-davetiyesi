import React, { useState } from 'react';
import { MessageSquare, Plus, Trash2 } from 'lucide-react';

export default function Guestbook({ messages, onAddMessage, onDeleteMessage, isAdminLoggedIn }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    onAddMessage({ name, message: text });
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
                padding: '1.25rem', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                gap: '1rem',
                borderLeft: '4px solid var(--primary-accent)'
              }}
            >
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-main)', fontWeight: 700 }}>
                    {item.name}
                  </h5>
                  {item.date && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {item.date}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '1rem', color: 'var(--text-main)', fontStyle: 'italic', fontWeight: 500, lineHeight: 1.5 }}>
                  "{item.message || item.text}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {/* Admin Delete Button */}
                {isAdminLoggedIn && (
                  <button 
                    title="Mesajı Sil (Yönetici)"
                    className="btn-outline"
                    style={{ padding: '0.35rem 0.6rem', color: '#dc2626', borderColor: '#fca5a5', borderRadius: '10px', background: '#fff5f5' }}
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
