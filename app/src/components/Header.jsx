export default function Header({ onHome }) {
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
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>🐲</span>
        Zodiac Songs
      </button>
      <span style={{ fontSize: '1.3rem' }}>
        🐀🐂🐅🐇🐉🐍🐎🐐🐒🐓🐕🐖
      </span>
    </header>
  );
}
