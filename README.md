# Grammar AI

Aplikasi web koreksi grammar bahasa Inggris. Pengguna mengetik sebuah kalimat,
lalu aplikasi mengembalikan kalimat yang sudah diperbaiki, penjelasan, dan skor
grammar (0–100) menggunakan **Gemini 2.5 Flash**.

Repositori ini adalah monorepo berisi dua bagian:

| Folder | Deskripsi | Stack |
|--------|-----------|-------|
| [`client/`](client/) | Antarmuka web (SPA) | React 19, Vite, Axios |
| [`server/`](server/) | REST API backend | Node.js (ESM), Express 5, @google/genai |

## Arsitektur

```
client (React + Vite)  ──HTTP──▶  server (Express)  ──▶  Gemini 2.5 Flash
   :5173                            :3000
```

Frontend memanggil endpoint `POST /api/grammar/check` pada backend. Backend
membangun prompt, memanggil Gemini dengan structured JSON output, lalu
mengembalikan hasil yang tervalidasi.

## Prasyarat

- Node.js 18+ (disarankan 20+)
- Gemini API key — dapatkan di https://aistudio.google.com/apikey

## Setup

### 1. Backend (`server/`)

```bash
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env
```

Isi `server/.env`:

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000

# Opsional — parameter generasi Gemini (pakai default jika dikosongkan)
GEMINI_TEMPERATURE=0.2    # 0.0–2.0, rendah = lebih konsisten
GEMINI_TOP_K=40           # 1–40
GEMINI_TOP_P=0.95         # 0.0–1.0
```

Jalankan:

```bash
npm run dev    # auto-restart saat development
npm start      # produksi
```

### 2. Frontend (`client/`)

```bash
cd client
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev
```

Buka URL yang ditampilkan Vite (default http://localhost:5173).
Pastikan `VITE_API_BASE_URL` di `client/.env` menunjuk ke backend
(default `http://localhost:3000`).

## API

`POST /api/grammar/check`

Request:

```json
{ "sentence": "I goes to school every day." }
```

Response:

```json
{
  "success": true,
  "data": {
    "original": "I goes to school every day.",
    "corrected": "I go to school every day.",
    "explanation": "...",
    "grammarScore": 90
  }
}
```

Detail lebih lanjut ada di [`server/README.md`](server/README.md).

## Catatan

- File `.env` **tidak** ikut di-commit (berisi API key). Gunakan `.env.example`
  sebagai template.
- `node_modules/` dan hasil build (`dist/`) juga diabaikan oleh Git.
