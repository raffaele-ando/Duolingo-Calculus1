import React, { useState } from 'react';
import { curriculum } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import { ArrowLeft, BookOpen, Lightbulb } from 'lucide-react';
import ExerciseView from './ExerciseView';

interface LessonViewProps {
  unitId: string;
  lessonId: string;
  onBack: () => void;
}

type ViewMode = 'theory' | 'exercises';

const LessonView: React.FC<LessonViewProps> = ({ unitId, lessonId, onBack }) => {
  const { startLesson } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('theory');

  const unit = curriculum.find(u => u.id === unitId);
  const lesson = unit?.lessons.find(l => l.id === lessonId);

  if (!unit || !lesson) {
    return <div>Lezione non trovata</div>;
  }

  const handleStartExercises = () => {
    startLesson(lessonId);
    setViewMode('exercises');
  };

  if (viewMode === 'exercises') {
    return (
      <ExerciseView
        lesson={lesson}
        onComplete={() => {
          onBack();
        }}
        onBack={() => setViewMode('theory')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Torna al percorso</span>
        </button>

        <div className={`${unit.color} text-white rounded-2xl p-8 mb-8 shadow-lg`}>
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-6xl">{unit.icon}</div>
            <div>
              <div className="text-sm opacity-90">{unit.title}</div>
              <h1 className="text-4xl font-bold">{lesson.title}</h1>
              <p className="text-lg mt-2 opacity-95">{lesson.description}</p>
            </div>
          </div>
        </div>

        {/* Theory Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center space-x-3 mb-6">
            <BookOpen className="w-8 h-8 text-duo-blue" />
            <h2 className="text-3xl font-bold text-gray-800">Teoria</h2>
          </div>
          
          <div className="space-y-4 text-gray-700 leading-relaxed">
            {lesson.theory.map((paragraph, index) => (
              <p
                key={index}
                className={`
                  ${paragraph.startsWith('DEFINIZIONE:') || paragraph.startsWith('TEOREMA') ? 'bg-blue-50 border-l-4 border-duo-blue p-4 rounded font-semibold' : ''}
                  ${paragraph.startsWith('DIMOSTRAZIONE:') ? 'bg-green-50 border-l-4 border-duo-green p-4 rounded italic' : ''}
                  ${paragraph.startsWith('•') ? 'ml-6' : ''}
                `}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Theorems Section */}
        {lesson.theorems.length > 0 && (
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-lg p-8 mb-6 border-2 border-duo-purple">
            <div className="flex items-center space-x-3 mb-6">
              <Lightbulb className="w-8 h-8 text-duo-purple" />
              <h2 className="text-3xl font-bold text-gray-800">Teoremi Fondamentali</h2>
            </div>
            
            <div className="space-y-4">
              {lesson.theorems.map((theorem, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-5 shadow-md"
                >
                  <p className="text-gray-800 leading-relaxed font-medium">
                    {theorem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Examples Section */}
        {lesson.examples.length > 0 && (
          <div className="bg-yellow-50 rounded-2xl shadow-lg p-8 mb-6 border-2 border-duo-yellow">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📝 Esempi</h2>
            
            <div className="space-y-3">
              {lesson.examples.map((example, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-4 shadow"
                >
                  <p className="text-gray-700 font-mono text-sm leading-relaxed">
                    {example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Start Exercises Button */}
        <div className="flex justify-center py-8">
          <button
            onClick={handleStartExercises}
            className="bg-duo-green hover:bg-green-600 text-white font-bold text-xl px-12 py-4 rounded-2xl shadow-duo hover:shadow-duo-hover transition-all duration-200 hover:-translate-y-1"
          >
            Inizia gli Esercizi
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonView;
