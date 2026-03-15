import { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import SongPage from './components/SongPage';

export default function App() {
  const [currentSong, setCurrentSong] = useState(null);

  return (
    <div style={{ minHeight: '100vh', background: '#FFF9F0' }}>
      <Header onHome={() => setCurrentSong(null)} />
      {currentSong ? (
        <SongPage song={currentSong} onBack={() => setCurrentSong(null)} />
      ) : (
        <Home onSelect={setCurrentSong} />
      )}
    </div>
  );
}
