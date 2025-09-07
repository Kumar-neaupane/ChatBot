# Neupane AI - React Frontend

A modern, responsive chatbot interface built with React and TypeScript.

## Features

- 🎨 Beautiful gradient UI with glassmorphism effects
- 💬 Real-time chat with AI backend
- 😊 Emoji picker with 60+ emojis
- 📱 Fully responsive design
- ⚡ Smooth animations and transitions
- 🎯 TypeScript for type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Make sure the backend server is running on port 5000:
```bash
cd ../backend
export OPENROUTER_API_KEY="your-api-key"
npm start
```

## Usage

- Type messages in the input field
- Click the emoji button to open the emoji picker
- Press Enter to send messages
- The chatbot will fetch responses from the backend API

## Tech Stack

- React 18
- TypeScript
- CSS3 with custom properties
- Font Awesome icons
- Fetch API for backend communication

## Project Structure

```
src/
├── App.tsx          # Main ChatBot component
├── App.css          # All styles and animations
├── index.tsx        # React app entry point
└── index.css        # Global styles and Font Awesome import
```
