import React, { useState, useEffect, useCallback } from 'react';
import { RAW_QUESTIONS } from './constants';
import { Question } from './types';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';
import { GraduationCap } from 'lucide-react';

// Shuffle function (Fisher-Yates)
function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  let currentIndex = newArray.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [newArray[currentIndex], newArray[randomIndex]] = [newArray[randomIndex], newArray[currentIndex]];
  }
  return newArray;
}

const TOTAL_QUESTIONS_COUNT = 100;

function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);

  const initQuiz = useCallback(() => {
    setLoading(true);
    // Shuffle original pool
    let pool = shuffle([...RAW_QUESTIONS]);
    
    // Fill up to TOTAL_QUESTIONS_COUNT by looping
    let finalSet: Question[] = [];
    while (finalSet.length < TOTAL_QUESTIONS_COUNT) {
        // Shuffle pool again before concatenating to ensure randomness in repeats if needed
        if (finalSet.length > 0 && finalSet.length % RAW_QUESTIONS.length === 0) {
           pool = shuffle([...RAW_QUESTIONS]); 
        }
        finalSet = finalSet.concat(pool);
    }
    
    // Slice exactly to needed count
    setQuestions(finalSet.slice(0, TOTAL_QUESTIONS_COUNT));
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setShowResult(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    initQuiz();
  }, [initQuiz]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      setShowResult(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <header className="mb-8 text-center animate-fade-in-down">
        <div className="flex items-center justify-center mb-3">
          <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl mb-2">
          Go Vap High School
        </h1>
        <p className="text-lg text-gray-600 font-medium">English Practice 2025-2026</p>
      </header>

      <main className="w-full flex-1 flex flex-col items-center justify-start">
        {!showResult ? (
          questions.length > 0 && (
            <QuestionCard
              question={questions[currentIndex]}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              onNext={handleNext}
              onAnswer={handleAnswer}
              isFinished={currentIndex === questions.length - 1}
            />
          )
        ) : (
          <ResultCard
            score={score}
            total={questions.length}
            onRestart={initQuiz}
          />
        )}
      </main>

      <footer className="mt-12 text-center text-gray-400 text-sm">
        <p>© 2025 Go Vap High School. All rights reserved.</p>
        <p className="mt-1">Designed for student success.</p>
      </footer>
    </div>
  );
}

export default App;