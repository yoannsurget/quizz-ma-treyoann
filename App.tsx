import React, { useState } from 'react';

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      questionText: "Quel est le symbole chimique de l’eau ?",
      options: ["O₂", "H₂O", "CO₂", "HO"],
      correctAnswer: "H₂O",
    },
    {
      questionText: "Combien y a-t-il de continents sur Terre ?",
      options: ["5", "6", "7", "8"],
      correctAnswer: "7",
    },
    {
      questionText: "Quelle planète est la plus proche du Soleil ?",
      options: ["Vénus", "Terre", "Mercure", "Mars"],
      correctAnswer: "Mercure",
    },
  ];

  if (!started) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
        <h1 className="text-3xl font-bold mb-6">Bienvenue sur le Quiz CE2 🌍</h1>
        <button
          onClick={() => setStarted(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Commencer le quiz
        </button>
      </div>
    );
  }

  if (step < questions.length) {
    const q = questions[step];
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
        <h2 className="text-xl font-semibold mb-4">{q.questionText}</h2>
        <div className="space-y-3">
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                if (opt === q.correctAnswer) setScore(score + 1);
                setStep(step + 1);
              }}
              className="block w-64 bg-white border border-gray-300 px-4 py-2 rounded-lg shadow hover:bg-blue-100 transition"
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-6 text-gray-500">Question {step + 1} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      <h2 className="text-2xl font-bold mb-4">Résultats 🎉</h2>
      <p className="text-lg mb-6">Score : {score} / {questions.length}</p>
      <button
        onClick={() => {
          setStarted(false);
          setStep(0);
          setScore(0);
        }}
        className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
      >
        Recommencer
      </button>
    </div>
  );
};

export default App;
