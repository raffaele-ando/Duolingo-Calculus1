import React, { useState, useEffect } from 'react';
import { Lesson } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, X, Check, AlertCircle, HelpCircle, Trophy } from 'lucide-react';
import MultipleChoiceExercise from './exercises/MultipleChoiceExercise';
import InputExercise from './exercises/InputExercise';
import TrueFalseExercise from './exercises/TrueFalseExercise';

interface ExerciseViewProps {
  lesson: Lesson;
  onComplete: () => void;
  onBack: () => void;
}

const ExerciseView: React.FC<ExerciseViewProps> = ({ lesson, onComplete, onBack }) => {
  const { userProgress, loseHeart, completeLesson, lessonState, setLessonState } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);

  const currentExercise = lesson.exercises[currentIndex];
  const progress = ((currentIndex + 1) / lesson.exercises.length) * 100;

  useEffect(() => {
    if (lessonState && lessonState.hearts <= 0) {
      // Game over
      alert('Hai esaurito le vite! Riposa e riprova più tardi.');
      onBack();
    }
  }, [lessonState]);

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const checkAnswer = () => {
    if (!selectedAnswer) return;

    const correct = Array.isArray(currentExercise.correctAnswer)
      ? currentExercise.correctAnswer.includes(selectedAnswer)
      : selectedAnswer.toLowerCase().trim() === currentExercise.correctAnswer.toLowerCase().trim();

    setIsCorrect(correct);
    setIsAnswered(true);

    if (correct) {
      setLessonState({
        ...lessonState!,
        correctAnswers: (lessonState?.correctAnswers || 0) + 1
      });
    } else {
      loseHeart();
      setLessonState({
        ...lessonState!,
        wrongAnswers: (lessonState?.wrongAnswers || 0) + 1
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < lesson.exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer('');
      setIsAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
    } else {
      // Lesson complete
      const score = lessonState?.correctAnswers || 0;
      const total = lesson.exercises.length;
      const percentage = (score / total) * 100;
      const xpEarned = Math.floor((percentage / 100) * lesson.xp);
      
      completeLesson(lesson.id, xpEarned);
      setShowCompletion(true);
    }
  };

  if (showCompletion) {
    const score = lessonState?.correctAnswers || 0;
    const total = lesson.exercises.length;
    const percentage = Math.round((score / total) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-b from-duo-green/20 to-white flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl mx-4 text-center">
          <Trophy className="w-24 h-24 text-duo-yellow mx-auto mb-6 animate-bounce" />
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Lezione Completata!
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            Hai completato <span className="font-bold text-duo-green">{lesson.title}</span>
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-8 mb-8">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-4xl font-bold text-duo-blue">{score}/{total}</div>
                <div className="text-sm text-gray-600 mt-2">Risposte Corrette</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-duo-yellow">{percentage}%</div>
                <div className="text-sm text-gray-600 mt-2">Precisione</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-duo-green">+{Math.floor((percentage / 100) * lesson.xp)}</div>
                <div className="text-sm text-gray-600 mt-2">XP Guadagnati</div>
              </div>
            </div>
          </div>

          <button
            onClick={onComplete}
            className="bg-duo-green hover:bg-green-600 text-white font-bold text-xl px-12 py-4 rounded-2xl shadow-duo hover:shadow-duo-hover transition-all duration-200"
          >
            Continua
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-gray-800"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-2">
              {Array.from({ length: userProgress.maxHearts }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-6 h-6 ${
                    i < (lessonState?.hearts || 0)
                      ? 'text-duo-red fill-duo-red'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-duo-green h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-sm text-gray-600 text-right mt-1">
            {currentIndex + 1} / {lesson.exercises.length}
          </div>
        </div>

        {/* Exercise Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {currentExercise.question}
          </h2>

          {currentExercise.type === 'multiple-choice' && (
            <MultipleChoiceExercise
              exercise={currentExercise}
              selectedAnswer={selectedAnswer}
              onAnswer={handleAnswer}
              isAnswered={isAnswered}
              isCorrect={isCorrect}
            />
          )}

          {currentExercise.type === 'input' && (
            <InputExercise
              exercise={currentExercise}
              answer={selectedAnswer}
              onAnswer={handleAnswer}
              isAnswered={isAnswered}
              isCorrect={isCorrect}
            />
          )}

          {currentExercise.type === 'true-false' && (
            <TrueFalseExercise
              exercise={currentExercise}
              selectedAnswer={selectedAnswer}
              onAnswer={handleAnswer}
              isAnswered={isAnswered}
              isCorrect={isCorrect}
            />
          )}

          {/* Hint Button */}
          {!isAnswered && currentExercise.hint && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="mt-4 flex items-center space-x-2 text-duo-blue hover:text-blue-600"
            >
              <HelpCircle className="w-5 h-5" />
              <span>{showHint ? 'Nascondi' : 'Mostra'} Suggerimento</span>
            </button>
          )}

          {showHint && currentExercise.hint && (
            <div className="mt-4 bg-blue-50 border-l-4 border-duo-blue p-4 rounded">
              <p className="text-blue-800">
                <strong>💡 Suggerimento:</strong> {currentExercise.hint}
              </p>
            </div>
          )}

          {/* Explanation */}
          {isAnswered && (
            <div className={`
              mt-6 p-4 rounded-lg border-l-4
              ${isCorrect 
                ? 'bg-green-50 border-duo-green' 
                : 'bg-red-50 border-duo-red'
              }
            `}>
              <div className="flex items-start space-x-3">
                {isCorrect ? (
                  <Check className="w-6 h-6 text-duo-green flex-shrink-0 mt-1" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-duo-red flex-shrink-0 mt-1" />
                )}
                <div>
                  <h3 className={`font-bold text-lg mb-2 ${
                    isCorrect ? 'text-duo-green' : 'text-duo-red'
                  }`}>
                    {isCorrect ? 'Corretto! 🎉' : 'Non è corretto'}
                  </h3>
                  <p className="text-gray-700">{currentExercise.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center">
          {!isAnswered ? (
            <button
              onClick={checkAnswer}
              disabled={!selectedAnswer}
              className={`
                font-bold text-xl px-12 py-4 rounded-2xl shadow-duo transition-all duration-200
                ${selectedAnswer
                  ? 'bg-duo-green hover:bg-green-600 text-white hover:-translate-y-1'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              Controlla
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-duo-blue hover:bg-blue-600 text-white font-bold text-xl px-12 py-4 rounded-2xl shadow-duo hover:shadow-duo-hover transition-all duration-200 hover:-translate-y-1"
            >
              {currentIndex < lesson.exercises.length - 1 ? 'Prossimo' : 'Completa'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExerciseView;
