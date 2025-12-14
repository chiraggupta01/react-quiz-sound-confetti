"use client";
import React, { useState } from "react";

const difficultyLevels = [
  {
    id: "easy",
    name: "Easy",
    description: "10 seconds per question",
    timer: 10,
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    id: "medium",
    name: "Medium",
    description: "5 seconds per question",
    timer: 5,
    color: "bg-yellow-500 hover:bg-yellow-600",
  },
  {
    id: "hard",
    name: "Hard",
    description: "3 seconds per question",
    timer: 3,
    color: "bg-red-500 hover:bg-red-600",
  },
];

export default function HomePage({ onStartQuiz }) {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const handleStart = () => {
    if (selectedLevel) {
      onStartQuiz(selectedLevel);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎯 Quiz Challenge
          </h1>
          <p className="text-gray-600 text-lg">
            Test your knowledge with our interactive quiz!
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📋 How to Play
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="mr-2">1️⃣</span>
              <span>Select a difficulty level below</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">2️⃣</span>
              <span>Answer 8 questions about web development</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">3️⃣</span>
              <span>Each question has a time limit based on difficulty</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">4️⃣</span>
              <span>Get instant feedback with sounds and animations</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">5️⃣</span>
              <span>View your score and share your achievement!</span>
            </li>
          </ul>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            🎚️ Choose Difficulty Level
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {difficultyLevels.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level)}
                className={`p-6 rounded-lg border-2 transition-all transform ${
                  selectedLevel?.id === level.id
                    ? `${level.color} text-white border-transparent scale-105 shadow-lg`
                    : "bg-gray-50 text-gray-700 border-gray-300 hover:border-gray-400 hover:shadow-md"
                }`}
              >
                <div className="text-2xl font-bold mb-2">{level.name}</div>
                <div className="text-sm opacity-90">{level.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          disabled={!selectedLevel}
          className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
        >
          {selectedLevel ? "🚀 Start Quiz" : "Select a difficulty level to start"}
        </button>
      </div>
    </div>
  );
}

export { difficultyLevels };
