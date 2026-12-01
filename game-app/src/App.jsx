import { useState } from 'react';
import Header from './components/Header';
import GameSummary from './components/GameSummary';
import GameForm from './components/GameForm';
import GameList from './components/GameList';
import './App.css';

const INITIAL_GAMES = [
  {
    id: 1,
    judul: "Marvel's Spider-Man 2",
    genre: 'Action Adventure',
    platform: 'PC / PS5',
    status: 'Selesai',
  },
  {
    id: 2,
    judul: 'It Takes Two',
    genre: 'Co-op Adventure',
    platform: 'PC',
    status: 'Sedang Dimainkan',
  },
  {
    id: 3,
    judul: 'Sekiro: Shadows Die Twice',
    genre: 'Action RPG',
    platform: 'PC',
    status: 'Belum Dimainkan',
  },
];

function App() {
  const [games, setGames] = useState(INITIAL_GAMES);
  const [judul, setJudul] = useState('');
  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [status, setStatus] = useState('Belum Dimainkan');

  const handleAddGame = (e) => {
    e.preventDefault();
    if (!judul.trim() || !genre.trim() || !platform.trim()) return;

    const newGame = {
      id: Date.now(),
      judul: judul.trim(),
      genre: genre.trim(),
      platform: platform.trim(),
      status,
    };

    setGames((prevGames) => [...prevGames, newGame]);
    setJudul('');
    setGenre('');
    setPlatform('');
    setStatus('Belum Dimainkan');
  };

  const finishedCount = games.filter((game) => game.status === 'Selesai').length;

  return (
    <div className="app-container">
      <Header
        title="Katalog Data Game"
        subtitle="Koleksi game dan status progres bermain"
      />

      <GameSummary totalGames={games.length} finishedCount={finishedCount} />

      <GameForm
        judul={judul}
        genre={genre}
        platform={platform}
        status={status}
        onJudulChange={setJudul}
        onGenreChange={setGenre}
        onPlatformChange={setPlatform}
        onStatusChange={setStatus}
        onSubmit={handleAddGame}
      />

      <GameList games={games} entityName="Game" />
    </div>
  );
}

export default App;