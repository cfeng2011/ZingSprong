import { useEffect, useRef, useState } from 'react';
import { useLang } from '../LanguageContext';

const WORK_MS = 20 * 60 * 1000; // 20 minutes of active use
const REST_S = 20; // 20-second rest (20-20-20 rule)
const STORAGE_KEY = 'zodiac-oogpauze-stickers';

export default function EyeBreak() {
  const { t } = useLang();
  const [phase, setPhase] = useState('working'); // 'working' | 'resting' | 'done'
  const [countdown, setCountdown] = useState(REST_S);
  const [stickers, setStickers] = useState(() => {
    try {
      return parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
    } catch {
      return 0;
    }
  });
  const activeMs = useRef(0);

  // Count active time only while the tab is visible
  useEffect(() => {
    if (phase !== 'working') return undefined;
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') {
        activeMs.current += 1000;
        if (activeMs.current >= WORK_MS) {
          setCountdown(REST_S);
          setPhase('resting');
        }
      }
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Rest countdown — no dismiss until it reaches zero
  useEffect(() => {
    if (phase !== 'resting') return undefined;
    const id = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          setPhase('done');
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  const finish = () => {
    const next = stickers + 1;
    setStickers(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // storage unavailable — sticker is session-only
    }
    activeMs.current = 0;
    setPhase('working');
  };

  if (phase === 'working') return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.eyeTitle}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 24,
        background: 'linear-gradient(135deg, #7dd3fc, #a5b4fc, #f9a8d4)',
      }}
    >
      <div className="animate-bounce" style={{ fontSize: '5rem', marginBottom: 16 }}>🐲</div>
      <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,0.2)', marginBottom: 12 }}>
        {t.eyeTitle}
      </h2>
      <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'rgba(255,255,255,0.95)', maxWidth: 420, marginBottom: 32 }}>
        {t.eyeInstruction}
      </p>
      {phase === 'resting' ? (
        <div role="timer" style={{ fontSize: '6rem', fontWeight: 900, color: '#fff', textShadow: '0 4px 16px rgba(0,0,0,0.25)' }}>
          {countdown}
        </div>
      ) : (
        <button
          onClick={finish}
          style={{
            background: '#fff',
            color: '#6366f1',
            fontSize: '1.5rem',
            fontWeight: 900,
            padding: '20px 40px',
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            cursor: 'pointer',
          }}
        >
          {t.eyeDone} 🎉
        </button>
      )}
      <p style={{ marginTop: 32, fontSize: '1.1rem', fontWeight: 800, color: 'rgba(255,255,255,0.95)' }}>
        ⭐ {t.eyeStickers}: {stickers}
      </p>
    </div>
  );
}
