function GameForm({
  judul,
  genre,
  platform,
  status,
  onJudulChange,
  onGenreChange,
  onPlatformChange,
  onStatusChange,
  onSubmit,
}) {
  return (
    <form className="game-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Judul Game (contoh: Sekiro: Shadows Die Twice)"
        value={judul}
        onChange={(e) => onJudulChange(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Genre (contoh: Action RPG)"
        value={genre}
        onChange={(e) => onGenreChange(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Platform (contoh: PC / PS5)"
        value={platform}
        onChange={(e) => onPlatformChange(e.target.value)}
        required
      />
      <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
        <option value="Belum Dimainkan">Belum Dimainkan</option>
        <option value="Sedang Dimainkan">Sedang Dimainkan</option>
        <option value="Selesai">Selesai</option>
      </select>
      <button type="submit">Tambah</button>
    </form>
  );
}

export default GameForm;