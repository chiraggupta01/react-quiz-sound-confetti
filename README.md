# React Quiz App with Sound & Confetti

An interactive quiz application built with Next.js and React, featuring sound effects, confetti animations, timer functionality, score tracking, and LinkedIn sharing.

## Features

- 🏠 **Home Page** - Welcome screen with instructions and level selection
- 🎚️ **Difficulty Levels** - Choose from Easy (10s), Medium (5s), or Hard (3s) per question
- ⏱️ **Dynamic Timer** - Timer duration based on selected difficulty level
- 🎯 **8 Quiz Questions** - Covering web development topics (HTML, CSS, JavaScript, React)
- 📊 **Score Tracking** - Real-time score display and final results summary
- 🎉 **Confetti Animation** - Celebratory confetti on correct answers
- 🔊 **Sound Effects** - Audio feedback for correct/incorrect answers
- 📈 **Progress Indicator** - Visual progress bar showing quiz completion
- 🔗 **LinkedIn Sharing** - Share your quiz results on LinkedIn
- 🔄 **Restart Functionality** - Easy quiz restart or return to home

## Tech Stack

- Next.js 15.5
- React 19.1
- Tailwind CSS 4.0
- canvas-confetti

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/react-quiz-sound-confetti.git
   cd react-quiz-sound-confetti
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
react-quiz-sound-confetti/
├── public/
│   └── sounds/
│       ├── win.mp3
│       └── lost.mp3
├── src/
│   └── app/
│       ├── Components/
│       │   ├── HomePage.js      # Home page with instructions and level selection
│       │   └── QuizApp.js       # Main quiz component
│       ├── page.js              # Main page with navigation logic
│       ├── layout.js
│       └── globals.css
└── package.json
```

## License

MIT License
