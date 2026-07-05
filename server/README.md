# Grammar Correction Chatbot Backend

English grammar correction backend built with Node.js, Express, and Gemini 2.5 Flash.

## Features

- `POST /api/grammar/check` — corrects an English sentence and returns the corrected text, an explanation, and a grammar score (0–100).

## Tech Stack

- Node.js (ES Modules)
- Express.js
- @google/genai (Gemini 2.5 Flash)
- dotenv, cors

## Setup

```bash
npm install
```

Create a `.env` file in the `server/` directory:

```
GEMINI_API_KEY=your_api_key_here
PORT=3000
```

## Run

```bash
npm run dev   # development with auto-restart
npm start     # production
```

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
    "original": "...",
    "corrected": "...",
    "explanation": "...",
    "grammarScore": 90
  }
}
```
