import { useState } from 'react';
import styles from '../PersonalWeb.module.css';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

const FIELD_LABELS = {
  title: 'Judul',
  description: 'Deskripsi',
  genre: 'Genre',
  rating: 'Rating',
  releaseYear: 'Tahun Rilis',
  price: 'Harga',
  platforms: 'Platform',
  badge: 'Badge',
  developer: 'Developer',
};

async function postJson(path, body, token) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Server tidak dapat dihubungi.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = Array.isArray(data.message) ? data.message.join(', ') : data.message;
    const error = new Error(message || 'Permintaan gagal.');
    error.status = response.status;
    throw error;
  }
  return data;
}

// Panel ini hanya mengisi draf ke form. Penyimpanan tetap lewat tombol Simpan.
export default function AiDraftPanel({ token, onToken, onDraft }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fallbackFields, setFallbackFields] = useState(null);

  const run = async (action) => {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (err) {
      if (err.status === 401 && token) onToken('');
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const login = () =>
    run(async () => {
      const data = await postJson('/auth/login', { username, password });
      setPassword('');
      onToken(data.access_token);
    });

  const createDraft = () =>
    run(async () => {
      setFallbackFields(null);
      const data = await postJson('/ai/game-draft', { text }, token);
      onDraft(data.draft);
      setFallbackFields(data.fallbackFields);
    });

  // Enter di dalam panel tidak boleh ikut mengirim form game.
  const onEnter = (action) => (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className={styles.aiPanel}>
      <strong>✨ Isi dengan AI</strong>

      {!token ? (
        <>
          <p className={styles.aiNote}>Login dulu untuk memakai fitur AI.</p>
          <div className={styles.formGrid}>
            <label className={styles.formField}>
              <span>Username</span>
              <input value={username} onChange={(e) => setUsername(e.target.value)} onKeyDown={onEnter(login)} />
            </label>
            <label className={styles.formField}>
              <span>Password</span>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={onEnter(login)} />
            </label>
          </div>
          <button type="button" className={styles.submitButton} onClick={login} disabled={busy || !username || !password}>
            {busy ? 'Memproses...' : 'Login'}
          </button>
        </>
      ) : (
        <>
          <label className={styles.formField}>
            <span>Ceritakan gamenya (10–500 karakter)</span>
            <textarea
              rows="3"
              maxLength="500"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Contoh: game balap futuristik rilis 2025 di PC dan PS5, harga 30 dolar"
            />
          </label>
          <button type="button" className={styles.submitButton} onClick={createDraft} disabled={busy || text.trim().length < 10}>
            {busy ? 'Membuat draf...' : 'Buat Draf'}
          </button>
        </>
      )}

      {error && <p className={styles.formError}>{error}</p>}

      {fallbackFields && (
        <p className={styles.aiNote}>
          Draf AI sudah diisikan ke form dan <b>belum disimpan</b>. Periksa dulu, isi URL Gambar, lalu klik Simpan.
          {fallbackFields.length > 0 &&
            ` Diisi nilai bawaan: ${fallbackFields.map((f) => FIELD_LABELS[f] ?? f).join(', ')}.`}
        </p>
      )}
    </div>
  );
}
