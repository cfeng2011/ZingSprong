import { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import SongPage from './components/SongPage';
import VideoIntro from './components/VideoIntro';

export default function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && (
        <VideoIntro onComplete={() => setShowIntro(false)} />
      )}
      <div style={{
        minHeight: '100vh',
        background: '#FFF9F0',
        opacity: showIntro ? 0 : 1,
        transition: 'opacity 0.5s ease 0.3s',
      }}>
        <Header onHome={() => setCurrentSong(null)} onSelect={setCurrentSong} currentSong={currentSong} />
        {currentSong ? (
          <SongPage song={currentSong} onBack={() => setCurrentSong(null)} />
        ) : (
          <Home onSelect={setCurrentSong} />
        )}
      </div>
    </>
  );
}
