import { useState } from 'react';
import { SONGS } from '../data/songs';
import { useLang } from '../LanguageContext';
import SongCard from './SongCard';
import FindYourAnimal from './FindYourAnimal';
import AnimalQuiz from './AnimalQuiz';

export default function Home({ onSelect }) {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState('animals'); // 'animals' | 'find' | 'quiz'

  const tabs = [
    { key: 'animals', label: t.tabAnimals },
    { key: 'find', label: t.tabFind },
    { key: 'quiz', label: t.tabQuiz },
  ];

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 16px 60px' }}>
      {/* Hero */}
      <div
        className="animate-slide-up"
        style={{ textAlign: 'center', marginBottom: 40 }}
      >
        <div style={{ fontSize: '4rem', marginBottom: 12 }} className="animate-float">
          🐲
        </div>
        <h1 style={{
          fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
          fontWeight: 900,
          background: 'linear-gradient(135deg, #FF6B35, #F7971E, #667EEA)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1,
          marginBottom: 12,
          letterSpacing: '-0.5px',
        }}>
          {t.heroTitle}
        </h1>
        <p style={{
          fontSize: '1rem',
          fontWeight: 600,
          color: '#888',
          maxWidth: 420,
          margin: '0 auto 28px',
          lineHeight: 1.6,
        }}>
          {t.heroSubtitle}
        </p>

        {/* Tab bar */}
        <div style={{
          display: 'inline-flex',
          background: '#F0EDE8',
          borderRadius: 16,
          padding: 4,
          gap: 4,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '12px 22px',
                borderRadius: 12,
                fontWeight: 800,
                fontSize: '0.95rem',
                transition: 'all 0.2s',
                background: activeTab === tab.key
                  ? '#fff'
                  : 'transparent',
                color: activeTab === tab.key ? '#333' : '#888',
                boxShadow: activeTab === tab.key ? '0 2px 10px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'animals' && (
        <div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
            gap: 16,
          }}>
            {SONGS.map((song, i) => (
              <SongCard
                key={song.id}
                song={song}
                onClick={onSelect}
                delay={i * 40}
              />
            ))}
          </div>

          {/* Info strip */}
          <div style={{
            marginTop: 36,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
          }}>
            {[
              { icon: '🎵', title: t.infoSongsTitle, desc: t.infoSongsDesc },
              { icon: '🔮', title: t.infoFindTitle, desc: t.infoFindDesc },
              { icon: '🎤', title: t.infoSingTitle, desc: t.infoSingDesc },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{
                background: '#fff',
                borderRadius: 18,
                padding: '20px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 8 }}>{icon}</div>
                <h3 style={{ fontWeight: 900, fontSize: '0.95rem', marginBottom: 4 }}>{title}</h3>
                <p style={{ fontSize: '0.82rem', color: '#888', fontWeight: 600, lineHeight: 1.5 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'find' && (
        <FindYourAnimal onSelect={onSelect} />
      )}

      {activeTab === 'quiz' && (
        <AnimalQuiz onSelect={onSelect} />
      )}
    </div>
  );
}
