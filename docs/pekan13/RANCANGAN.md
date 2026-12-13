# Rancangan Fitur AI – Rayhan Games Catalog (Pekan 13)

## Fitur
**Draf data game dari teks bebas.** Pengguna menulis cerita singkat tentang sebuah game, lalu AI mengubahnya menjadi draf isian form **Tambah Game**.

| Input pengguna | Output terstruktur |
|---|---|
| Teks bebas, 10–500 karakter. Contoh: "Game balap futuristik rilis 2025 di PC dan PS5, harga 30 dolar" | `title, description, genre, rating, releaseYear, price, platforms[], badge, developer` |

`codeName` diturunkan backend dari judul. URL gambar **tidak** diminta dari AI dan tetap diisi pengguna.

## Diagram arsitektur

![Rancangan tulisan tangan](screenshots/00-rancangan-tulisan-tangan.jpg)

```mermaid
flowchart LR
  subgraph U["Zona tidak dipercaya (browser)"]
    F["1. Frontend React<br/>form + teks bebas"]
    H["5. Frontend<br/>draf di form, pengguna memeriksa"]
  end
  subgraph S["Zona dipercaya (server)"]
    B["2. Backend NestJS<br/>POST /ai/game-draft<br/>JwtAuthGuard + DTO<br/>API key dari .env"]
    N["4. Backend<br/>normalize()"]
    D[("PostgreSQL")]
  end
  subgraph P["Pihak ketiga (tidak dipercaya)"]
    A["3. Provider AI"]
  end

  F -- "teks + token JWT" --> B
  B -- "prompt sistem + teks" --> A
  A -- "teks mentah" --> N
  N -- "draf yang sudah divalidasi" --> H
  H -- "klik Simpan: POST /games" --> D
```

## Trust boundary
1. **Browser → Backend.** Semua yang datang dari browser bisa dipalsukan, jadi endpoint memeriksa token JWT dan memvalidasi input dengan DTO.
2. **Backend → Provider AI.** Teks pengguna keluar dari sistem. Hanya teks deskripsi yang dikirim.
3. **Provider AI → Backend.** Balasan model dianggap data tidak dipercaya dan wajib melewati `normalize()`.

## Penyimpanan API key
`AI_API_KEY` hanya ada di `.env` backend dan hanya dibaca oleh endpoint `POST /ai/game-draft`. Frontend tidak pernah menerima key ini, dan `.env` tidak masuk Git.

## Human-in-the-loop
Endpoint AI tidak menulis ke database. Data baru tersimpan setelah pengguna memeriksa draf dan menekan **Simpan**.
