# Voice Translation App

A real-time voice translation application that uses speech recognition to capture audio, transcribe it, and translate it to different languages using OpenAI's API or Google Translate as a fallback.

## Features

- Real-time speech recognition
- Multi-language translation (English, Spanish, French)
- Real-time translation via WebSocket (Socket.IO)
- Automatic fallback to Google Translate if OpenAI API is unavailable
- Display of original and translated text

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key (optional, falls back to Google Translate if not provided)
- Modern browser with speech recognition support (Chrome, Edge, Safari)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
OPEN_API_KEY=your_openai_api_key_here
```

4. Start the backend server:
```bash
node server.js
```

The server will run on `http://localhost:3002`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port shown in the terminal)

## Usage

1. Make sure both backend and frontend servers are running
2. Open the app in your browser
3. Select your input language (the language you'll speak)
4. Select your output language (the target translation language)
5. Click "Start" to begin recording
6. Speak into your microphone
7. The app will transcribe your speech and translate it in real-time
8. Click "Stop" to end recording

## Technology Stack

- Frontend: React, TypeScript, Vite, Socket.IO Client
- Backend: Node.js, Socket.IO, OpenAI API
- Speech Recognition: Web Speech API
- Translation: OpenAI GPT-3.5-turbo (with Google Translate fallback)


## Notes

- The app requires microphone permissions to function
- Speech recognition works best in Chrome or Edge browsers
- If no OpenAI API key is provided, the app will use Google Translate as a fallback
- The translation service automatically handles errors and falls back gracefully
