import React from 'react';
import { Exercise } from '../../types';
import { Check, X } from 'lucide-react';

interface TrueFalseExerciseProps {
  exercise: Exercise;
  selectedAnswer: string;
  onAnswer: (answer: string) => void;
  isAnswered: boolean;
  isCorrect: boolean;
}

const TrueFalseExercise: React.FC<TrueFalseExerciseProps> = ({
  exercise,
  selectedAnswer,
  onAnswer,
  isAnswered,
  isCorrect
}) => {
  const getButtonStyle = (option: 'true' | 'false') => {
    if (!isAnswered) {
      return selectedAnswer === option
        ? option === 'true'
          ? 'border-duo-green bg-green-50 border-2'
          : 'border-duo-red bg-red-50 border-2'
        : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50';
    }

    if (option === exercise.correctAnswer) {
      return option === 'true'
        ? 'border-duo-green bg-green-50 border-2'
        : 'border-duo-red bg-red-50 border-2';
    }

    if (option === selectedAnswer && !isCorrect) {
      return 'border-gray-400 bg-gray-100 opacity-50';
    }

    return 'border-gray-200 bg-gray-50';
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        onClick={() => !isAnswered && onAnswer('true')}
        disabled={isAnswered}
        className={`
          p-8 rounded-2xl border-2 transition-all duration-200
          ${getButtonStyle('true')}
          ${!isAnswered ? 'cursor-pointer hover:scale-105' : 'cursor-default'}
        `}
      >
        <div className="flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-duo-green/20 flex items-center justify-center">
            <Check className="w-10 h-10 text-duo-green" />
          </div>
          <span className="text-2xl font-bold text-gray-800">VERO</span>
        </div>
      </button>

      <button
        onClick={() => !isAnswered && onAnswer('false')}
        disabled={isAnswered}
        className={`
          p-8 rounded-2xl border-2 transition-all duration-200
          ${getButtonStyle('false')}
          ${!isAnswered ? 'cursor-pointer hover:scale-105' : 'cursor-default'}
        `}
      >
        <div className="flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-duo-red/20 flex items-center justify-center">
            <X className="w-10 h-10 text-duo-red" />
          </div>
          <span className="text-2xl font-bold text-gray-800">FALSO</span>
        </div>
      </button>
    </div>
  );
};

export default TrueFalseExercise;
