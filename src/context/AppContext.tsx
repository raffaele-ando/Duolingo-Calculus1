import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProgress, LessonState } from '../types';
import { curriculum } from '../data/curriculum';

interface AppContextType {
  userProgress: UserProgress;
  updateProgress: (lessonId: string, xpGained: number) => void;
  loseHeart: () => void;
  resetHearts: () => void;
  lessonState: LessonState | null;
  setLessonState: (state: LessonState | null) => void;
  startLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string, xpGained: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_PROGRESS: UserProgress = {
  xp: 0,
  level: 1,
  streak: 0,
  hearts: 5,
  maxHearts: 5,
  completedLessons: [],
  currentLesson: null,
  lastActivityDate: new Date().toISOString(),
  unitsProgress: {}
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('algebraLingo_progress');
    if (saved) {
      return JSON.parse(saved);
    }
    return INITIAL_PROGRESS;
  });

  const [lessonState, setLessonState] = useState<LessonState | null>(null);

  useEffect(() => {
    localStorage.setItem('algebraLingo_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  useEffect(() => {
    const today = new Date().toDateString();
    const lastActivity = new Date(userProgress.lastActivityDate).toDateString();
    
    if (today !== lastActivity) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const wasYesterday = new Date(userProgress.lastActivityDate).toDateString() === yesterday.toDateString();
      
      setUserProgress(prev => ({
        ...prev,
        streak: wasYesterday ? prev.streak + 1 : 1,
        lastActivityDate: new Date().toISOString()
      }));
    }
  }, []);

  const updateProgress = (lessonId: string, xpGained: number) => {
    setUserProgress(prev => {
      const newXP = prev.xp + xpGained;
      const newLevel = Math.floor(newXP / 100) + 1;
      
      const unitId = curriculum.find(u => 
        u.lessons.some(l => l.id === lessonId)
      )?.id || '';
      
      const completedInUnit = prev.completedLessons.filter(id => 
        curriculum.find(u => u.id === unitId)?.lessons.some(l => l.id === id)
      ).length + 1;
      
      const totalInUnit = curriculum.find(u => u.id === unitId)?.lessons.length || 0;
      
      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        unitsProgress: {
          ...prev.unitsProgress,
          [unitId]: {
            completed: completedInUnit,
            total: totalInUnit
          }
        }
      };
    });
  };

  const loseHeart = () => {
    setUserProgress(prev => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1)
    }));
  };

  const resetHearts = () => {
    setUserProgress(prev => ({
      ...prev,
      hearts: prev.maxHearts
    }));
  };

  const startLesson = (lessonId: string) => {
    setUserProgress(prev => ({
      ...prev,
      currentLesson: lessonId
    }));
    
    setLessonState({
      currentExerciseIndex: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      hearts: userProgress.hearts,
      isComplete: false
    });
  };

  const completeLesson = (lessonId: string, xpGained: number) => {
    setUserProgress(prev => ({
      ...prev,
      completedLessons: [...new Set([...prev.completedLessons, lessonId])],
      currentLesson: null
    }));
    
    updateProgress(lessonId, xpGained);
    setLessonState(null);
  };

  return (
    <AppContext.Provider value={{
      userProgress,
      updateProgress,
      loseHeart,
      resetHearts,
      lessonState,
      setLessonState,
      startLesson,
      completeLesson
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
