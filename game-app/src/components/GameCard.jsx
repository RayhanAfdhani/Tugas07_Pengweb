function GameCard({ judul, genre, platform, status }) {
  return (
    <article className="game-card">
      <div>
        <div className="game-card-top">
          <span className="game-genre">{genre}</span>
          <span className="status-badge">{status}</span>
        </div>
        <h3 style={{ marginTop: '10px' }}>{judul}</h3>
      </div>
      <p className="game-platform">Platform: {platform}</p>
    </article>
  );
}

export default GameCard;