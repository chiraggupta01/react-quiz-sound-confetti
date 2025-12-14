"use client";
import { useState } from "react";
import HomePage from "./Components/HomePage";
import QuizApp from "./Components/QuizApp";

export default function Home() {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const handleStartQuiz = (level) => {
    setSelectedLevel(level);
    setShowQuiz(true);
  };

  const handleBackToHome = () => {
    setShowQuiz(false);
    setSelectedLevel(null);
  };

  if (showQuiz) {
    return <QuizApp level={selectedLevel} onBackToHome={handleBackToHome} />;
  }

  return <HomePage onStartQuiz={handleStartQuiz} />;
}
