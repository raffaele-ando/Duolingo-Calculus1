import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import LearningPath from './components/LearningPath';
import LessonView from './components/LessonView';

type View = 'path' | 'lesson';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('path');
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  const handleLessonSelect = (unitId: string, lessonId: string) => {
    setSelectedUnit(unitId);
    setSelectedLesson(lessonId);
    setCurrentView('lesson');
  };

  const handleBackToPath = () => {
    setCurrentView('path');
    setSelectedUnit(null);
    setSelectedLesson(null);
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        
        {currentView === 'path' && (
          <LearningPath onLessonSelect={handleLessonSelect} />
        )}
        
        {currentView === 'lesson' && selectedUnit && selectedLesson && (
          <LessonView
            unitId={selectedUnit}
            lessonId={selectedLesson}
            onBack={handleBackToPath}
          />
        )}
      </div>
    </AppProvider>
  );
};

export default App;
