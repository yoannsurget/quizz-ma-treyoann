import React, { useState, useCallback } from 'react';
import { GameState, Question } from './types';
// import { generateQuiz } from './services/geminiService';
// import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Home);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Fonction remplacée pour éviter l'appel à generateQuiz (fichier manquant)
  const handleStartQuiz = useCallback(async (category: string) => {
    setGameState(GameState.Loading);
    setError(null);
    setSelectedCategory(category);

    // Simulation de génération de quiz statique
    const newQuestions: Question[] = [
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

    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState(GameState.Quiz);
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  }, []);

  const handleNextQuestion = useCallback(() => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      setGameState(GameState.Results);
    }
  }, [currentQuestionIndex, questions.length]);
  
  const handleRestart = useCallback(() => {
    handleStartQuiz(selectedCategory);
  }, [handleStartQuiz, selectedCategory]);

  const handleGoHome = useCallback(() => {
    setGameState(GameState.Home);
    setQuestions([]);
    setError(null);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Loading:
        return <LoadingSpinner />;
      case GameState.Quiz:
        return (
          <QuizScreen
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
          />
        );
      case GameState.Results:
        return (
          <ResultsScreen
            score={score}
            totalQuestions={questions.length}
            onRestart={handleRestart}
            onGoHome={handleGoHome}
          />
        );
      case GameState.Home:
      default:
        // Remplacement de HomeScreen par un écran de démarrage minimal
        return (
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-800">Bienvenue sur le Quiz CE2</h1>
            {error && <p className="text-red-500">{error}</p>}
            <button
              onClick={() => handleStartQuiz('Général')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Commencer le quiz
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-light-gray">
      <Header />
      <main className="flex-grow container mx-auto p-4 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
