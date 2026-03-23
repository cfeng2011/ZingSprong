import { useState, useRef } from 'react';

export default function VideoIntro({ onComplete }) {
  const videoRef = useRef(null);
  const [phase, setPhase] = useState('tap');   // 'tap' | 'playing' | 'exiting'
  const [progress, setProgress] = useState(0);

  // User taps to start — this gesture unlocks both video + audio on mobile
  const handleStart = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.play().catch(() => {
        // If unmuted play fails, try muted as fallback
        video.muted = true;
        video.play();
      });
    }
    setPhase('playing');
  };

  const handleExit = () => {
    setPhase('exiting');
    if (videoRef.current) videoRef.current.pause();
    setTimeout(() => onComplete(), 800);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const { currentTime, duration } = videoRef.current;
      if (duration) setProgress((currentTime / duration) * 100);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      background: '#000',
      opacity: phase === 'exiting' ? 0 : 1,
      transition: 'opacity 0.8s ease',
      overflow: 'hidden',
    }}>
      {/* Video — preloaded but paused until user taps */}
      <video
        ref={videoRef}
        src="/intro-video.mp4"
        preload="auto"
        playsInline
        webkit-playsinline=""
        onEnded={handleExit}
        onTimeUpdate={handleTimeUpdate}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: phase === 'tap' ? 0.3 : 1,
          transition: 'opacity 0.6s ease',
        }}
      />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: phase === 'tap'
          ? 'linear-gradient(135deg, rgba(20,10,30,0.9) 0%, rgba(40,15,50,0.85) 50%, rgba(15,10,35,0.9) 100%)'
          : 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.3) 100%)',
        transition: 'background 0.6s ease',
        pointerEvents: 'none',
      }} />

      {/* ===== PHASE 1: Tap to Start ===== */}
      {phase === 'tap' && (
        <div
          onClick={handleStart}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '40px 24px',
            cursor: 'pointer',
          }}
        >
          {/* Floating zodiac emojis background */}
          <div style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}>
            {['🐀','🐂','🐅','🐇','🐉','🐍','🐎','🐐','🐒','🐓','🐕','🐖'].map((emoji, i) => (
              <span key={i} style={{
                position: 'absolute',
                fontSize: `${1.2 + (i % 3) * 0.8}rem`,
                opacity: 0.12,
                left: `${8 + (i * 7.5) % 85}%`,
                top: `${10 + (i * 23) % 75}%`,
                animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}>{emoji}</span>
            ))}
          </div>

          {/* Main dragon */}
          <div className="animate-float" style={{
            fontSize: 'clamp(4rem, 15vw, 6rem)',
            marginBottom: 20,
            filter: 'drop-shadow(0 4px 20px rgba(255,107,53,0.4))',
          }}>
            🐲
          </div>

          {/* Chinese title */}
          <h1 style={{
            fontSize: 'clamp(2rem, 7vw, 3.2rem)',
            fontWeight: 900,
            background: 'linear-gradient(135deg, #FFD700, #FF6B35, #FF4081)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textAlign: 'center',
            lineHeight: 1.2,
            marginBottom: 16,
          }}>
            十二生肖
            <br />
            童谣奇妙之旅
          </h1>

          {/* Subtitle */}
          <p style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: 'clamp(0.85rem, 3vw, 1.05rem)',
            fontWeight: 600,
            textAlign: 'center',
            maxWidth: 400,
            lineHeight: 1.8,
            marginBottom: 32,
          }}>
            专为宝贝打造的12首原创英文儿歌
            <br />
            每首歌对应一个生肖动物，边听边学
            <br />
            <span style={{ color: '#FFD700' }}>
              让孩子在音乐中爱上中国文化 ✨
            </span>
          </p>

          {/* Feature tags */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 36,
          }}>
            {['原创音乐', '趣味歌词', '生肖知识', '中英双语启蒙'].map(tag => (
              <span key={tag} style={{
                background: 'rgba(255,180,50,0.2)',
                border: '1px solid rgba(255,200,100,0.3)',
                borderRadius: 50,
                padding: '5px 14px',
                color: '#FFD700',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Play button */}
          <div className="intro-enter-btn" style={{
            background: 'linear-gradient(135deg, #FF6B35, #F7971E)',
            borderRadius: 60,
            padding: '18px 48px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 4px 30px rgba(255,107,53,0.5)',
          }}>
            <span style={{ fontSize: '1.5rem' }}>▶</span>
            <span style={{
              color: '#fff',
              fontSize: '1.1rem',
              fontWeight: 800,
            }}>
              点击播放
            </span>
          </div>

          <p style={{
            marginTop: 14,
            color: 'rgba(255,255,255,0.4)',
            fontSize: '0.75rem',
            fontWeight: 600,
          }}>
            点击屏幕任意位置即可播放
          </p>
        </div>
      )}

      {/* ===== PHASE 2: Video Playing ===== */}
      {phase === 'playing' && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: '40px 24px',
          paddingBottom: '60px',
        }}>
          {/* Top badge */}
          <div style={{
            position: 'absolute',
            top: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(12px)',
            borderRadius: 50,
            padding: '8px 20px',
            border: '1px solid rgba(255,255,255,0.2)',
            animation: 'slide-up 0.6s ease forwards',
          }}>
            <span style={{ fontSize: '1.2rem' }}>🐲</span>
            <span style={{
              color: '#fff',
              fontWeight: 800,
              fontSize: '0.85rem',
              letterSpacing: '0.5px',
            }}>
              CHINESE ZODIAC SONGS
            </span>
          </div>

          {/* Chinese headline over video */}
          <h1 className="animate-slide-up" style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 'clamp(1.6rem, 6vw, 2.8rem)',
            fontWeight: 900,
            color: '#fff',
            textAlign: 'center',
            lineHeight: 1.3,
            marginBottom: 12,
            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
          }}>
            十二生肖 · 童谣奇妙之旅
          </h1>

          <p className="animate-slide-up" style={{
            color: 'rgba(255,255,255,0.9)',
            fontSize: 'clamp(0.85rem, 3vw, 1.05rem)',
            fontWeight: 600,
            textAlign: 'center',
            maxWidth: 480,
            lineHeight: 1.8,
            marginBottom: 28,
            textShadow: '0 1px 10px rgba(0,0,0,0.4)',
          }}>
            专为宝贝打造的12首原创英文儿歌
            <br />
            <span style={{ color: '#FFD700' }}>
              让孩子在音乐中爱上中国文化 ✨
            </span>
          </p>

          {/* Enter app button */}
          <button
            onClick={handleExit}
            className="intro-enter-btn"
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #F7971E)',
              border: 'none',
              borderRadius: 50,
              padding: '14px 36px',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: 800,
              boxShadow: '0 4px 24px rgba(255,107,53,0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            开始探索 🎵
          </button>

          <button
            onClick={handleExit}
            style={{
              marginTop: 14,
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.5)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            跳过视频 →
          </button>
        </div>
      )}

      {/* Progress bar — only during playback */}
      {phase === 'playing' && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: 'rgba(255,255,255,0.1)',
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #FF6B35, #FFD700)',
            transition: 'width 0.3s linear',
          }} />
        </div>
      )}
    </div>
  );
}
