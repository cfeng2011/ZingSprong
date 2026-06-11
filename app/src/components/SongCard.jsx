import { useState } from 'react';
import { useLang } from '../LanguageContext';

export default function SongCard({ song, onClick, delay = 0 }) {
  const { lang } = useLang();
  const [hovered, setHovered] = useState(false);
  const displayName = lang === 'nl' && song.nl ? song.nl.animal : song.animal;

  return (
    <button
      onClick={() => onClick(song)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: song.bgGradient,
        borderRadius: 24,
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'translateY(-6px) scale(1.03)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? '0 16px 40px rgba(0,0,0,0.2)'
          : '0 6px 20px rgba(0,0,0,0.1)',
        animation: `slide-up 0.4s ease ${delay}ms both`,
        minWidth: 0,
      }}
    >
      <span style={{ fontSize: '3.5rem', lineHeight: 1 }} className={hovered ? 'animate-bounce' : ''}>
        {song.emoji}
      </span>
      <span style={{
        fontSize: '1rem',
        fontWeight: 900,
        color: '#fff',
        textShadow: '0 2px 8px rgba(0,0,0,0.25)',
        letterSpacing: '-0.2px',
      }}>
        {displayName}
      </span>
      <span style={{
        fontSize: '0.72rem',
        fontWeight: 700,
        color: 'rgba(255,255,255,0.85)',
        background: 'rgba(0,0,0,0.15)',
        borderRadius: 20,
        padding: '2px 10px',
      }}>
        #{song.zodiacOrder}
      </span>
    </button>
  );
}
