import { useState } from 'react';
import { getZodiacAnimal } from '../data/songs';
import { useLang } from '../LanguageContext';

export default function FindYourAnimal({ onSelect }) {
  const { lang, t } = useLang();
  const [year, setYear] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [revealed, setRevealed] = useState(false);

  function handleFind() {
    const y = parseInt(year, 10);
    if (!y || y < 1900 || y > 2100) {
      setError(t.findError);
      setResult(null);
      return;
    }
    setError('');
    const animal = getZodiacAnimal(y);
    setResult(animal);
    setRevealed(false);
    setTimeout(() => setRevealed(true), 50);
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleFind();
  }

  return (
    <section style={{
      background: 'linear-gradient(135deg, #667EEA22, #764BA222)',
      border: '2px solid #C3B1E1',
      borderRadius: 28,
      padding: '32px 28px',
      maxWidth: 500,
      margin: '0 auto',
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 8, textAlign: 'center' }}>
        {t.findTitle}
      </h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: 20, fontWeight: 600, fontSize: '0.9rem' }}>
        {t.findSubtitle}
      </p>

      <div style={{ display: 'flex', gap: 10 }}>
        <input
          type="number"
          value={year}
          onChange={e => setYear(e.target.value)}
          onKeyDown={handleKey}
          placeholder={t.findPlaceholder}
          min="1900"
          max="2100"
          style={{
            flex: 1,
            padding: '14px 18px',
            borderRadius: 14,
            border: '2px solid #C3B1E1',
            fontSize: '1.1rem',
            fontWeight: 700,
            background: '#fff',
            color: '#2D2D2D',
          }}
        />
        <button
          onClick={handleFind}
          style={{
            background: 'linear-gradient(135deg, #667EEA, #764BA2)',
            color: '#fff',
            padding: '14px 22px',
            borderRadius: 14,
            fontWeight: 900,
            fontSize: '1rem',
            transition: 'transform 0.1s',
          }}
          onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.95)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {t.findButton}
        </button>
      </div>

      {error && (
        <p style={{ color: '#e74c3c', fontWeight: 700, marginTop: 10, textAlign: 'center' }}>{error}</p>
      )}

      {result && revealed && (
        <div
          className="animate-pop-in"
          style={{
            marginTop: 24,
            background: result.bgGradient,
            borderRadius: 20,
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '5rem', marginBottom: 8 }}>{result.emoji}</div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
            {t.youAre} {lang === 'nl' && result.nl ? result.nl.animal : result.animal}!
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', margin: '12px 0' }}>
            {(lang === 'nl' && result.nl ? result.nl.traits : result.traits).map(t => (
              <span key={t} style={{
                background: 'rgba(255,255,255,0.3)',
                borderRadius: 20,
                padding: '4px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#fff',
              }}>
                {t}
              </span>
            ))}
          </div>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600, fontSize: '0.85rem', marginBottom: 16 }}>
            {t.yourYears} {result.years.filter(y => y >= 1960 && y <= 2043).join(' · ')}
          </p>
          <button
            onClick={() => onSelect(result)}
            style={{
              background: 'rgba(255,255,255,0.9)',
              color: result.color,
              padding: '12px 24px',
              borderRadius: 14,
              fontWeight: 900,
              fontSize: '1rem',
              transition: 'transform 0.1s',
            }}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.95)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {t.hearMySong}
          </button>
        </div>
      )}
    </section>
  );
}
