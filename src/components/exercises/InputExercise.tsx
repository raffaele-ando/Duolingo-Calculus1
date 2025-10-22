import React from 'react';
import { Exercise } from '../../types';

interface InputExerciseProps {
  exercise: Exercise;
  answer: string;
  onAnswer: (answer: string) => void;
  isAnswered: boolean;
  isCorrect: boolean;
}

const InputExercise: React.FC<InputExerciseProps> = ({
  exercise,
  answer,
  onAnswer,
  isAnswered,
  isCorrect
}) => {
  const getBorderColor = () => {
    if (!isAnswered) return 'border-gray-300 focus:border-duo-blue';
    return isCorrect ? 'border-duo-green' : 'border-duo-red';
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 Inserisci la tua risposta numerica o algebrica
        </p>
      </div>
      
      <input
        type="text"
        value={answer}
        onChange={(e) => !isAnswered && onAnswer(e.target.value)}
        disabled={isAnswered}
        placeholder="La tua risposta..."
        className={`
          w-full px-6 py-4 text-xl font-mono rounded-xl border-2 transition-all
          ${getBorderColor()}
          ${isAnswered ? 'bg-gray-50' : 'bg-white'}
          focus:outline-none focus:ring-2 focus:ring-offset-2
          ${!isAnswered && 'focus:ring-duo-blue'}
        `}
      />

      {isAnswered && !isCorrect && (
        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-duo-yellow">
          <p className="text-yellow-800">
            <strong>Risposta corretta:</strong> {exercise.correctAnswer}
          </p>
        </div>
      )}
    </div>
  );
};

export default InputExercise;
