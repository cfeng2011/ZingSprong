import { useMemo, useState } from 'react';
import { SONGS } from '../data/songs';
import { useLang } from '../LanguageContext';

// One riddle per zodiac animal; answer = song id
const RIDDLES = [
  {
    songId: 1,
    riddle: {
      nl: 'Ik ben klein en snel en superslim. Ik was de allereerste in de grote race!',
      en: 'I am small and fast and super clever. I was the very first in the great race!',
    },
  },
  {
    songId: 2,
    riddle: {
      nl: 'Ik ben groot en sterk en werk de hele dag. Ik heb nooit haast, maar kom altijd aan.',
      en: 'I am big and strong and work all day. I am never in a hurry, but I always arrive.',
    },
  },
  {
    songId: 3,
    riddle: {
      nl: 'Ik heb oranje en zwarte strepen en kan heel hard brullen!',
      en: 'I have orange and black stripes and I can roar very loudly!',
    },
  },
  {
    songId: 4,
    riddle: {
      nl: 'Ik heb lange oren en hop de hele dag door de bloemen.',
      en: 'I have long ears and hop through the flowers all day.',
    },
  },
  {
    songId: 5,
    riddle: {
      nl: 'Ik vlieg door de lucht, heb glanzende schubben en breng geluk!',
      en: 'I fly through the sky, have shiny scales, and bring good luck!',
    },
  },
  {
    songId: 6,
    riddle: {
      nl: 'Ik heb geen pootjes, maar ik glij overal naartoe. Sss!',
      en: 'I have no legs, but I glide everywhere. Sss!',
    },
  },
  {
    songId: 7,
    riddle: {
      nl: 'Ik galoppeer over het veld met wapperende manen. Klip-klop!',
      en: 'I gallop across the field with my mane in the wind. Clip-clop!',
    },
  },
  {
    songId: 8,
    riddle: {
      nl: 'Ik klim op heuvels, knabbel aan blaadjes en heb een sikje.',
      en: 'I climb hills, nibble on leaves, and have a little beard.',
    },
  },
  {
    songId: 9,
    riddle: {
      nl: 'Ik slinger van boom naar boom en maak gekke bekken!',
      en: 'I swing from tree to tree and make silly faces!',
    },
  },
  {
    songId: 10,
    riddle: {
      nl: 'Ik maak iedereen wakker als de zon opkomt. Kukeleku!',
      en: 'I wake everyone up when the sun rises. Cock-a-doodle-doo!',
    },
  },
  {
    songId: 11,
    riddle: {
      nl: 'Ik kwispel met mijn staart en ben je allerbeste vriend!',
      en: 'I wag my tail and I am your very best friend!',
    },
  },
  {
    songId: 12,
    riddle: {
      nl: 'Ik rol graag in de modder en knor van plezier!',
      en: 'I love rolling in the mud and grunt with joy!',
    },
  },
];

const ROUND_SIZE = 6;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildRound() {
  return shuffle(RIDDLES).slice(0, ROUND_SIZE).map((riddle) => {
    const correct = SONGS.find((s) => s.id === riddle.songId);
    const wrong = shuffle(SONGS.filter((s) => s.id !== riddle.songId)).slice(0, 2);
    return { riddle, options: shuffle([correct, ...wrong]) };
  });
}

export default function AnimalQuiz({ onSelect }) {
  const { lang, t } = useLang();
  const [round, setRound] = useState(buildRound);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = round[index];
  const correctSong = useMemo(
    () => SONGS.find((s) => s.id === current.riddle.songId),
    [current]
  );

  const animalName = (song) => (lang === 'nl' && song.nl ? song.nl.animal : song.animal);

  const pick = (song) => {
    if (picked !== null) return;
    setPicked(song.id);
    if (song.id === correctSong.id) setScore((s) => s + 1);
  };

  const next = () => {
    setPicked(null);
    if (index < round.length - 1) {
      setIndex(index + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setRound(buildRound());
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const stars = score >= 5 ? '⭐⭐⭐' : score >= 3 ? '⭐⭐' : '⭐';
    return (
      <section style={{
        background: 'linear-gradient(135deg, #F7971E22, #FF6B3522)',
        border: '2px solid #FFD9A0',
        borderRadius: 28,
        padding: '40px 28px',
        maxWidth: 500,
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '4rem', marginBottom: 8 }} className="animate-bounce">🏆</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>{t.quizDone}</h2>
        <p style={{ fontSize: '2rem', marginBottom: 8 }}>{stars}</p>
        <p style={{ fontWeight: 800, fontSize: '1.2rem', color: '#555', marginBottom: 24 }}>
          {t.quizScore}: {score} / {round.length}
        </p>
        <button
          onClick={restart}
          style={{
            background: 'linear-gradient(135deg, #F7971E, #FF6B35)',
            color: '#fff',
            padding: '16px 28px',
            borderRadius: 16,
            fontWeight: 900,
            fontSize: '1.05rem',
          }}
        >
          {t.quizAgain} 🎯
        </button>
      </section>
    );
  }

  return (
    <section style={{
      background: 'linear-gradient(135deg, #F7971E22, #FF6B3522)',
      border: '2px solid #FFD9A0',
      borderRadius: 28,
      padding: '32px 28px',
      maxWidth: 540,
      margin: '0 auto',
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 4, textAlign: 'center' }}>
        {t.quizTitle}
      </h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: 8, fontWeight: 600, fontSize: '0.9rem' }}>
        {t.quizSubtitle}
      </p>
      <p style={{ textAlign: 'center', color: '#aaa', fontWeight: 800, fontSize: '0.8rem', marginBottom: 20 }}>
        {index + 1} / {round.length} · ⭐ {score}
      </p>

      {/* Riddle card */}
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: '24px',
        marginBottom: 20,
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🤔</div>
        <p style={{ fontSize: '1.1rem', fontWeight: 800, lineHeight: 1.6, color: '#333' }}>
          {current.riddle.riddle[lang]}
        </p>
      </div>

      {/* Answer options */}
      <div style={{ display: 'grid', gap: 12 }}>
        {current.options.map((song) => {
          const isPicked = picked === song.id;
          const isCorrect = song.id === correctSong.id;
          const showResult = picked !== null;
          return (
            <button
              key={song.id}
              onClick={() => pick(song)}
              className={showResult && isPicked && isCorrect ? 'animate-bounce' : ''}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                background: showResult && isCorrect ? '#D9F5DF'
                  : showResult && isPicked ? '#FFE0E0'
                  : '#fff',
                border: showResult && isCorrect ? '2px solid #5CC97A'
                  : showResult && isPicked ? '2px solid #FF8888'
                  : '2px solid #EEE',
                borderRadius: 16,
                padding: '16px 20px',
                minHeight: 64,
                fontWeight: 900,
                fontSize: '1.05rem',
                color: '#333',
                cursor: picked === null ? 'pointer' : 'default',
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: '2rem' }}>{song.emoji}</span>
              {animalName(song)}
              {showResult && isCorrect && <span style={{ marginLeft: 'auto' }}>✅</span>}
              {showResult && isPicked && !isCorrect && <span style={{ marginLeft: 'auto' }}>❌</span>}
            </button>
          );
        })}
      </div>

      {/* Feedback + next */}
      {picked !== null && (
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <p style={{ fontWeight: 900, fontSize: '1.1rem', marginBottom: 12, color: picked === correctSong.id ? '#3BA55D' : '#E06666' }}>
            {picked === correctSong.id ? `🎉 ${t.quizCorrect}` : `💪 ${t.quizWrong}`}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => onSelect(correctSong)}
              style={{
                background: '#fff',
                border: `2px solid ${correctSong.color}`,
                color: correctSong.color,
                padding: '12px 20px',
                borderRadius: 14,
                fontWeight: 900,
                fontSize: '0.95rem',
              }}
            >
              {t.hearMySong}
            </button>
            <button
              onClick={next}
              style={{
                background: 'linear-gradient(135deg, #F7971E, #FF6B35)',
                color: '#fff',
                padding: '12px 24px',
                borderRadius: 14,
                fontWeight: 900,
                fontSize: '0.95rem',
              }}
            >
              {t.quizNext}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
