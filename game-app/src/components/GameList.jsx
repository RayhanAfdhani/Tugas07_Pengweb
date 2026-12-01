import GameCard from './GameCard';

function GameList({ games, entityName }) {
  if (games.length === 0) {
    return <p className="empty-state">Belum ada data {entityName}</p>;
  }

  return (
    <section className="game-list">
      {games.map((game) => (
        <GameCard
          key={game.id}
          judul={game.judul}
          genre={game.genre}
          platform={game.platform}
          status={game.status}
        />
      ))}
    </section>
  );
}

export default GameList;