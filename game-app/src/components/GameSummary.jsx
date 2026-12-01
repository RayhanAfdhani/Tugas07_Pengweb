function GameSummary({ totalGames, finishedCount }) {
  return (
    <section className="summary-bar">
      <span className="summary-title">Ringkasan Data Game</span>
      <div className="summary-stats">
        <span className="stat-pill">
          Total Game: <strong>{totalGames}</strong>
        </span>
        <span className="stat-pill">
          Selesai: <strong>{finishedCount}</strong>
        </span>
      </div>
    </section>
  );
}

export default GameSummary;