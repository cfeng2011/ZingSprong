import { useState, useEffect, useRef } from 'react';
import { useLang } from '../LanguageContext';

function AudioPlayer({ src, color, onTime }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    const onEnded = () => setPlaying(false);
    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);
    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.pause();
    };
  }, []);

  // Report playback state up for karaoke highlighting
  useEffect(() => {
    if (onTime) onTime(progress, duration, playing);
  }, [progress, duration, playing, onTime]);

  function togglePlay() {
    const audio = audioRef.current;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play(); setPlaying(true); }
  }

  function seek(e) {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * duration;
  }

  function fmt(s) {
    if (!s || isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  }

  const pct = duration ? (progress / duration) * 100 : 0;

  return (
    <div style={{
      background: '#fff',
      borderRadius: 16,
      padding: '16px 20px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
      marginBottom: 24,
    }}>
      <audio ref={audioRef} src={src} preload="metadata" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          onClick={togglePlay}
          style={{
            width: 64, height: 64,
            borderRadius: '50%',
            background: color,
            color: '#fff',
            fontSize: '1.6rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            transition: 'transform 0.1s',
          }}
          onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.92)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {playing ? '⏸' : '▶'}
        </button>
        <div style={{ flex: 1 }}>
          <div
            onClick={seek}
            style={{
              height: 10, background: '#EEE', borderRadius: 5,
              cursor: 'pointer', position: 'relative', overflow: 'hidden',
            }}
          >
            <div style={{
              height: '100%', width: `${pct}%`,
              background: color, borderRadius: 5,
              transition: 'width 0.1s linear',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#aaa' }}>{fmt(progress)}</span>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#aaa' }}>{fmt(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getSections(song, t) {
  const sections = [
    { label: `${t.verse} 1`, key: 'verse1', icon: '🎵' },
    { label: t.chorus, key: 'chorus', icon: '⭐' },
    { label: `${t.verse} 2`, key: 'verse2', icon: '🎵' },
  ];
  if (song.bridge) sections.push({ label: t.bridge, key: 'bridge', icon: '🌉' });
  sections.push({ label: t.chorus, key: 'chorus', icon: '⭐' });
  return sections;
}

function playAnimalSound(song) {
  // Use Web Audio API to generate a simple tone as a placeholder
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const frequencies = {
      Rat: [880, 1100, 880],
      Ox: [110, 138, 110],
      Tiger: [220, 165, 220],
      Rabbit: [660, 784, 660],
      Dragon: [440, 554, 659],
      Snake: [330, 370, 330],
      Horse: [523, 659, 784],
      Goat: [392, 494, 392],
      Monkey: [440, 587, 698],
      Rooster: [880, 1108, 1319],
      Dog: [440, 554, 440],
      Pig: [262, 330, 392],
    };
    const freqs = frequencies[song.animal] || [440];
    let time = ctx.currentTime;
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
      osc.start(time);
      osc.stop(time + 0.25);
      time += 0.22;
    });
  } catch (_) {}
}

function LyricsSection({ lines, nlLines, label, icon, active, delay, color, activeLine, showTranslation }) {
  const isChorus = label.includes('Refrein') || label.includes('Chorus');
  const isBridge = label.includes('Brug') || label.includes('Bridge');
  return (
    <div
      style={{
        marginBottom: 20,
        animation: active ? `slide-up 0.4s ease ${delay}ms both` : 'none',
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 10,
      }}>
        <span style={{ fontSize: '1rem' }}>{icon}</span>
        <span style={{
          fontSize: '0.78rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: '#888',
        }}>{label}</span>
      </div>
      {lines.map((line, i) => {
        const isActive = activeLine === i;
        return (
          <div
            key={i}
            style={{
              paddingLeft: 12,
              borderLeft: isChorus ? '3px solid #FFB347' : isBridge ? '3px solid #C3B1E1' : '3px solid #E0E0E0',
              marginBottom: showTranslation ? 8 : 0,
              background: isActive ? `${color}1A` : 'transparent',
              borderRadius: isActive ? '0 10px 10px 0' : 0,
              transition: 'background 0.3s',
            }}
          >
            <p
              style={{
                fontSize: isActive ? '1.15rem' : '1.05rem',
                fontWeight: isActive ? 900 : 700,
                lineHeight: 1.7,
                color: isActive ? color : '#2D2D2D',
                fontStyle: isBridge ? 'italic' : 'normal',
                transition: 'all 0.3s',
              }}
            >
              {isActive ? '🎤 ' : ''}{line}
            </p>
            {showTranslation && nlLines && nlLines[i] && (
              <p style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#999',
                lineHeight: 1.5,
                fontStyle: 'italic',
                marginTop: -4,
                paddingBottom: 4,
              }}>
                {nlLines[i]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function SongPage({ song, onBack }) {
  const { lang, t } = useLang();
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [audioState, setAudioState] = useState({ progress: 0, duration: 0, playing: false });
  const bounceRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [song]);

  function handleSound() {
    setSoundPlaying(true);
    playAnimalSound(song);
    setTimeout(() => setSoundPlaying(false), 900);
  }

  const isNl = lang === 'nl' && song.nl;
  const displayName = isNl ? song.nl.animal : song.animal;
  const displaySound = isNl ? song.nl.sound : song.sound;
  const displayTraits = isNl ? song.nl.traits : song.traits;

  const sections = getSections(song, t);

  // Karaoke: distribute all lyric lines evenly over the song duration
  const lineCounts = sections.map(s => song[s.key].length);
  const totalLines = lineCounts.reduce((a, b) => a + b, 0);
  const { progress, duration, playing } = audioState;
  const globalActive = playing && duration > 0
    ? Math.min(totalLines - 1, Math.floor((progress / duration) * totalLines))
    : -1;
  const sectionOffsets = lineCounts.reduce((acc, n) => {
    acc.offsets.push(acc.sum);
    acc.sum += n;
    return acc;
  }, { offsets: [], sum: 0 }).offsets;

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px 60px' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          background: 'rgba(0,0,0,0.07)',
          borderRadius: 12,
          padding: '12px 20px',
          fontWeight: 800,
          fontSize: '1rem',
          color: '#555',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.13)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.07)')}
      >
        {t.backToAnimals}
      </button>

      {/* Hero card */}
      <div
        className="animate-slide-up"
        style={{
          background: song.bgGradient,
          borderRadius: 28,
          padding: '40px 28px',
          textAlign: 'center',
          marginBottom: 24,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -20,
            right: -20,
            fontSize: '8rem',
            opacity: 0.1,
            lineHeight: 1,
          }}
        >
          {song.emoji}
        </div>

        <button
          ref={bounceRef}
          onClick={handleSound}
          className={soundPlaying ? 'animate-bounce' : 'animate-float'}
          style={{
            fontSize: '6rem',
            background: 'none',
            lineHeight: 1,
            marginBottom: 12,
            cursor: 'pointer',
            transition: 'transform 0.1s',
            display: 'block',
            margin: '0 auto 12px',
          }}
          title={t.tapHint}
        >
          {song.emoji}
        </button>

        <h1 style={{
          fontSize: '2.2rem',
          fontWeight: 900,
          color: '#fff',
          textShadow: '0 3px 12px rgba(0,0,0,0.3)',
          marginBottom: 6,
        }}>
          {t.theAnimal} {displayName}
        </h1>

        <p style={{
          fontSize: '1.1rem',
          fontWeight: 700,
          color: 'rgba(255,255,255,0.85)',
          marginBottom: 16,
        }}>
          {displaySound}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {displayTraits.map(tr => (
            <span key={tr} style={{
              background: 'rgba(255,255,255,0.25)',
              borderRadius: 20,
              padding: '5px 14px',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#fff',
              backdropFilter: 'blur(4px)',
            }}>
              {tr}
            </span>
          ))}
        </div>
      </div>

      {/* Audio player */}
      {song.audioFile && (
        <AudioPlayer src={song.audioFile} color={song.color} onTime={(progress, duration, playing) => setAudioState({ progress, duration, playing })} />
      )}

      {/* Music info bar */}
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: '14px 20px',
        marginBottom: 24,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
      }}>
        {[
          { label: 'Key', value: song.key },
          { label: 'BPM', value: song.bpm },
          { label: 'Time', value: song.timeSignature },
          { label: 'Style', value: song.style },
        ].map(({ label, value }) => (
          <div key={label} style={{ flex: '1 1 100px', minWidth: 80 }}>
            <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: '#aaa', marginBottom: 2 }}>
              {label}
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#333' }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Lyrics */}
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: '28px 24px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
        marginBottom: 24,
      }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: 8 }}>
            🎤 {t.lyrics}
          </h2>
          {song.songTitle && (
            <p style={{ fontSize: '0.82rem', color: '#aaa', fontWeight: 700, marginTop: 4 }}>
              "{song.songTitle}"{isNl ? ` — met Nederlandse ${t.translation}` : ''}
            </p>
          )}
        </div>
        {sections.map((section, i) => (
          <LyricsSection
            key={i}
            lines={song[section.key]}
            nlLines={isNl ? song.nl[section.key] : null}
            label={section.label}
            icon={section.icon}
            active
            delay={i * 60}
            color={song.color}
            activeLine={globalActive >= 0 ? globalActive - sectionOffsets[i] : -1}
            showTranslation={!!isNl}
          />
        ))}
      </div>

      {/* Zodiac years */}
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: '24px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
      }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 900, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          📅 {displayName} {t.years}
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {song.years.map(y => (
            <span key={y} style={{
              background: song.bgGradient,
              borderRadius: 10,
              padding: '5px 14px',
              fontSize: '0.85rem',
              fontWeight: 800,
              color: '#fff',
            }}>
              {y}
            </span>
          ))}
        </div>
      </div>

      {/* Tap hint */}
      <p style={{ textAlign: 'center', color: '#aaa', fontWeight: 600, fontSize: '0.8rem', marginTop: 20 }}>
        {song.emoji} {t.tapHint}
      </p>
    </div>
  );
}
