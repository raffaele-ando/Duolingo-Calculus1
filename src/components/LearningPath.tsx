import React from 'react';
import { curriculum } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import { CheckCircle, Lock, PlayCircle, Star } from 'lucide-react';

interface LearningPathProps {
  onLessonSelect: (unitId: string, lessonId: string) => void;
}

const LearningPath: React.FC<LearningPathProps> = ({ onLessonSelect }) => {
  const { userProgress } = useApp();

  const isLessonUnlocked = (unitIndex: number, lessonIndex: number): boolean => {
    if (unitIndex === 0 && lessonIndex === 0) return true;
    
    const allPreviousLessons: string[] = [];
    for (let u = 0; u < unitIndex; u++) {
      curriculum[u].lessons.forEach(l => allPreviousLessons.push(l.id));
    }
    for (let l = 0; l < lessonIndex; l++) {
      allPreviousLessons.push(curriculum[unitIndex].lessons[l].id);
    }
    
    return allPreviousLessons.every(id => userProgress.completedLessons.includes(id));
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    return userProgress.completedLessons.includes(lessonId);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-center mb-2">Il Tuo Percorso</h1>
      <p className="text-center text-gray-600 mb-8">
        Completa le lezioni per sbloccare nuovi concetti
      </p>

      <div className="space-y-12">
        {curriculum.map((unit, unitIndex) => {
          const progress = userProgress.unitsProgress[unit.id];
          const completed = progress?.completed || 0;
          const total = unit.lessons.length;
          const percentage = total > 0 ? (completed / total) * 100 : 0;

          return (
            <div key={unit.id} className="relative">
              {/* Unit Header */}
              <div className={`${unit.color} text-white rounded-2xl p-6 shadow-lg mb-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-5xl">{unit.icon}</div>
                    <div>
                      <h2 className="text-2xl font-bold">{unit.title}</h2>
                      <p className="text-white/90 mt-1">{unit.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{completed}/{total}</div>
                    <div className="text-sm text-white/80">Completate</div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-white h-full transition-all duration-500 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              {/* Lessons Path */}
              <div className="relative">
                {/* Vertical connecting line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-200 -translate-x-1/2 -z-10" />

                <div className="space-y-6">
                  {unit.lessons.map((lesson, lessonIndex) => {
                    const unlocked = isLessonUnlocked(unitIndex, lessonIndex);
                    const completed = isLessonCompleted(lesson.id);
                    const isLeft = lessonIndex % 2 === 0;

                    return (
                      <div
                        key={lesson.id}
                        className={`flex items-center ${isLeft ? 'justify-start' : 'justify-end'}`}
                      >
                        <button
                          onClick={() => unlocked ? onLessonSelect(unit.id, lesson.id) : null}
                          disabled={!unlocked}
                          className={`
                            relative group
                            ${isLeft ? 'mr-auto' : 'ml-auto'}
                            ${unlocked ? 'cursor-pointer' : 'cursor-not-allowed'}
                          `}
                          style={{ width: 'calc(50% - 3rem)' }}
                        >
                          <div
                            className={`
                              ${completed ? 'bg-duo-green' : unlocked ? 'bg-white' : 'bg-gray-100'}
                              ${unlocked && !completed ? 'shadow-duo hover:shadow-duo-hover' : ''}
                              border-2
                              ${completed ? 'border-duo-green' : unlocked ? 'border-gray-300' : 'border-gray-200'}
                              rounded-2xl p-6
                              transition-all duration-200
                              ${unlocked && !completed ? 'hover:-translate-y-1' : ''}
                            `}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className={`
                                  text-lg font-bold mb-2
                                  ${completed ? 'text-white' : unlocked ? 'text-gray-800' : 'text-gray-400'}
                                `}>
                                  {lesson.title}
                                </h3>
                                <p className={`
                                  text-sm
                                  ${completed ? 'text-white/90' : unlocked ? 'text-gray-600' : 'text-gray-400'}
                                `}>
                                  {lesson.description}
                                </p>
                                <div className={`
                                  mt-3 flex items-center space-x-2
                                  ${completed ? 'text-white/90' : unlocked ? 'text-gray-500' : 'text-gray-400'}
                                `}>
                                  <Star className="w-4 h-4" />
                                  <span className="text-sm font-semibold">{lesson.xp} XP</span>
                                </div>
                              </div>
                              <div className="ml-4">
                                {completed ? (
                                  <CheckCircle className="w-8 h-8 text-white" />
                                ) : unlocked ? (
                                  <PlayCircle className="w-8 h-8 text-duo-blue" />
                                ) : (
                                  <Lock className="w-8 h-8 text-gray-400" />
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Connection to center line */}
                          <div
                            className={`
                              absolute top-1/2 w-12 h-1 bg-gray-200
                              ${isLeft ? 'left-full' : 'right-full'}
                            `}
                            style={{ transform: 'translateY(-50%)' }}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LearningPath;
