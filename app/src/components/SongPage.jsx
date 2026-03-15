import { useState, useEffect, useRef } from 'react';

function AudioPlayer({ src, color }) {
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
            width: 48, height: 48,
            borderRadius: '50%',
            background: color,
            color: '#fff',
            fontSize: '1.2rem',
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
              height: 8, background: '#EEE', borderRadius: 4,
              cursor: 'pointer', position: 'relative', overflow: 'hidden',
            }}
          >
            <div style={{
              height: '100%', width: `${pct}%`,
              background: color, borderRadius: 4,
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

function getSections(song) {
  const sections = [
    { label: 'Verse 1', key: 'verse1', icon: '🎵' },
    { label: 'Chorus', key: 'chorus', icon: '⭐' },
    { label: 'Verse 2', key: 'verse2', icon: '🎵' },
  ];
  if (song.bridge) sections.push({ label: 'Bridge', key: 'bridge', icon: '🌉' });
  sections.push({ label: 'Chorus', key: 'chorus', icon: '⭐' });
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

function LyricsSection({ lines, label, icon, active, delay }) {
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
      {lines.map((line, i) => (
        <p
          key={i}
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            lineHeight: 1.7,
            color: '#2D2D2D',
            paddingLeft: 12,
            borderLeft: label === 'Chorus' ? '3px solid #FFB347' : label === 'Bridge' ? '3px solid #C3B1E1' : '3px solid #E0E0E0',
            fontStyle: label === 'Bridge' ? 'italic' : 'normal',
          }}
        >
          {line}
        </p>
      ))}
    </div>
  );
}

export default function SongPage({ song, onBack }) {
  const [soundPlaying, setSoundPlaying] = useState(false);
  const bounceRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [song]);

  function handleSound() {
    setSoundPlaying(true);
    playAnimalSound(song);
    setTimeout(() => setSoundPlaying(false), 900);
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px 60px' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          background: 'rgba(0,0,0,0.07)',
          borderRadius: 12,
          padding: '10px 18px',
          fontWeight: 800,
          fontSize: '0.9rem',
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
        ← All Animals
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
          title={`Tap to hear the ${song.animal}!`}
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
          The {song.animal}
        </h1>

        <p style={{
          fontSize: '1.1rem',
          fontWeight: 700,
          color: 'rgba(255,255,255,0.85)',
          marginBottom: 16,
        }}>
          {song.sound}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {song.traits.map(t => (
            <span key={t} style={{
              background: 'rgba(255,255,255,0.25)',
              borderRadius: 20,
              padding: '5px 14px',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#fff',
              backdropFilter: 'blur(4px)',
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Audio player */}
      {song.audioFile && (
        <AudioPlayer src={song.audioFile} color={song.color} />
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
            🎤 Lyrics
          </h2>
          {song.songTitle && (
            <p style={{ fontSize: '0.82rem', color: '#aaa', fontWeight: 700, marginTop: 4 }}>
              "{song.songTitle}"
            </p>
          )}
        </div>
        {getSections(song).map((section, i) => (
          <LyricsSection
            key={i}
            lines={song[section.key]}
            label={section.label}
            icon={section.icon}
            active
            delay={i * 60}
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
          📅 {song.animal} Years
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
        {song.audioFile ? `Tap ${song.emoji} for a sound effect!` : `Tap the ${song.emoji} to hear a sound!`}
      </p>
    </div>
  );
}
