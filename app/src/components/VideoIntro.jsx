import { useState, useRef, useEffect } from 'react';

export default function VideoIntro({ onComplete }) {
  const videoRef = useRef(null);
  const [showContent, setShowContent] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Show overlay text after a brief delay
    const timer = setTimeout(() => setShowContent(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleUnmute = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      setIsMuted(true); // hide the unmute hint
    }
    setIsMuted(false);
  };

  const handleEnter = () => {
    setIsExiting(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setTimeout(() => onComplete(), 800);
  };

  const handleVideoEnd = () => {
    handleEnter();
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
      opacity: isExiting ? 0 : 1,
      transition: 'opacity 0.8s ease',
      overflow: 'hidden',
    }}>
      {/* Video */}
      <video
        ref={videoRef}
        src="/intro-video.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        onTimeUpdate={handleTimeUpdate}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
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
          transform: `translateX(-50%) translateY(${showContent ? 0 : -30}px)`,
          opacity: showContent ? 1 : 0,
          transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
          borderRadius: 50,
          padding: '8px 20px',
          border: '1px solid rgba(255,255,255,0.2)',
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

        {/* Chinese headline */}
        <h1 style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 'clamp(1.6rem, 6vw, 2.8rem)',
          fontWeight: 900,
          color: '#fff',
          textAlign: 'center',
          lineHeight: 1.3,
          marginBottom: 12,
          textShadow: '0 2px 20px rgba(0,0,0,0.5)',
          opacity: showContent ? 1 : 0,
          transform: `translateY(${showContent ? 0 : 40}px)`,
          transition: 'all 0.8s ease 0.2s',
        }}>
          十二生肖 · 童谣奇妙之旅
        </h1>

        {/* Chinese subtitle */}
        <p style={{
          color: 'rgba(255,255,255,0.9)',
          fontSize: 'clamp(0.85rem, 3vw, 1.05rem)',
          fontWeight: 600,
          textAlign: 'center',
          maxWidth: 480,
          lineHeight: 1.8,
          marginBottom: 8,
          textShadow: '0 1px 10px rgba(0,0,0,0.4)',
          opacity: showContent ? 1 : 0,
          transform: `translateY(${showContent ? 0 : 40}px)`,
          transition: 'all 0.8s ease 0.4s',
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
          marginBottom: 28,
          opacity: showContent ? 1 : 0,
          transform: `translateY(${showContent ? 0 : 30}px)`,
          transition: 'all 0.8s ease 0.6s',
        }}>
          {['原创音乐', '趣味歌词', '生肖知识', '中英双语启蒙'].map(tag => (
            <span key={tag} style={{
              background: 'rgba(255,180,50,0.25)',
              border: '1px solid rgba(255,200,100,0.4)',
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

        {/* Buttons */}
        <div style={{
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          opacity: showContent ? 1 : 0,
          transform: `translateY(${showContent ? 0 : 30}px)`,
          transition: 'all 0.8s ease 0.8s',
        }}>
          {/* Unmute button */}
          {isMuted && (
            <button
              onClick={handleUnmute}
              style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 50,
                padding: '14px 20px',
                color: '#fff',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
            >
              🔊 开启声音
            </button>
          )}

          {/* Enter button */}
          <button
            onClick={handleEnter}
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
              transition: 'all 0.3s',
            }}
          >
            开始探索 🎵
          </button>
        </div>

        {/* Skip */}
        <button
          onClick={handleEnter}
          style={{
            marginTop: 16,
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
            opacity: showContent ? 1 : 0,
            transition: 'all 0.8s ease 1s',
          }}
        >
          跳过视频 →
        </button>
      </div>

      {/* Progress bar */}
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
    </div>
  );
}
