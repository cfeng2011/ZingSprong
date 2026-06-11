import { SONGS } from '../data/songs';
import { useLang } from '../LanguageContext';

export default function Header({ onHome, onSelect, currentSong }) {
  const { lang, toggleLang, t } = useLang();
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(255,249,240,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '2px solid #FFE4B5',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <button
        onClick={onHome}
        style={{
          background: 'none',
          fontSize: '1.05rem',
          fontWeight: 800,
          color: '#FF6B35',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          letterSpacing: '-0.3px',
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>🐲</span>
        {t.appTitle}
      </button>
      <button
        onClick={toggleLang}
        title={lang === 'nl' ? 'Switch to English' : 'Schakel naar Nederlands'}
        style={{
          background: '#fff',
          border: '2px solid #FFE4B5',
          borderRadius: 12,
          padding: '6px 12px',
          fontSize: '1rem',
          fontWeight: 800,
          cursor: 'pointer',
          flexShrink: 0,
          marginLeft: 8,
          marginRight: 8,
        }}
      >
        {lang === 'nl' ? '🇬🇧 EN' : '🇳🇱 NL'}
      </button>
      <div style={{
        display: 'flex',
        gap: 2,
        flexWrap: 'nowrap',
        overflow: 'auto',
      }}>
        {SONGS.map(song => {
          const isActive = currentSong && currentSong.id === song.id;
          return (
            <button
              key={song.id}
              onClick={() => onSelect(song)}
              title={song.animal}
              style={{
                background: isActive ? song.color + '22' : 'none',
                border: 'none',
                borderRadius: 8,
                padding: '2px 3px',
                fontSize: '1.3rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                transform: isActive ? 'scale(1.25)' : 'scale(1)',
                filter: isActive ? 'drop-shadow(0 1px 4px ' + song.color + '88)' : 'none',
                flexShrink: 0,
              }}
            >
              {song.emoji}
            </button>
          );
        })}
      </div>
    </header>
  );
}
