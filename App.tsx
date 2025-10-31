
import React, { useState, useCallback } from 'react';
import { GameState, Question } from './types';
import { generateQuiz } from './services/geminiService';
import HomeScreen from './components/HomeScreen';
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

  const handleStartQuiz = useCallback(async (category: string) => {
    setGameState(GameState.Loading);
    setError(null);
    setSelectedCategory(category);
    try {
      const newQuestions = await generateQuiz(category);
      if (newQuestions.length > 0) {
        setQuestions(newQuestions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setGameState(GameState.Quiz);
      } else {
        throw new Error("Le quiz n'a pas pu être généré. Veuillez réessayer.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Une erreur inconnue est survenue.');
      setGameState(GameState.Home);
    }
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
        return <HomeScreen onStartQuiz={handleStartQuiz} error={error} />;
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