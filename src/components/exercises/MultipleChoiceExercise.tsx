import React from 'react';
import { Exercise } from '../../types';

interface MultipleChoiceExerciseProps {
  exercise: Exercise;
  selectedAnswer: string;
  onAnswer: (answer: string) => void;
  isAnswered: boolean;
  isCorrect: boolean;
}

const MultipleChoiceExercise: React.FC<MultipleChoiceExerciseProps> = ({
  exercise,
  selectedAnswer,
  onAnswer,
  isAnswered,
  isCorrect
}) => {
  const getButtonStyle = (option: string) => {
    if (!isAnswered) {
      return selectedAnswer === option
        ? 'border-duo-blue bg-blue-50 border-2'
        : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50';
    }

    const correctAnswer = Array.isArray(exercise.correctAnswer) 
      ? exercise.correctAnswer[0] 
      : exercise.correctAnswer;

    if (option === correctAnswer) {
      return 'border-duo-green bg-green-50 border-2';
    }

    if (option === selectedAnswer && !isCorrect) {
      return 'border-duo-red bg-red-50 border-2';
    }

    return 'border-gray-200 bg-gray-50';
  };

  return (
    <div className="space-y-3">
      {exercise.options?.map((option, index) => (
        <button
          key={index}
          onClick={() => !isAnswered && onAnswer(option)}
          disabled={isAnswered}
          className={`
            w-full text-left p-4 rounded-xl border-2 transition-all duration-200
            ${getButtonStyle(option)}
            ${!isAnswered ? 'cursor-pointer' : 'cursor-default'}
          `}
        >
          <div className="flex items-center space-x-3">
            <div className={`
              w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold
              ${selectedAnswer === option && !isAnswered ? 'border-duo-blue bg-duo-blue text-white' : 'border-gray-400 text-gray-600'}
            `}>
              {String.fromCharCode(65 + index)}
            </div>
            <span className="font-medium text-gray-800">{option}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default MultipleChoiceExercise;
