export type ExerciseType = 'multiple-choice' | 'input' | 'matching' | 'true-false' | 'proof-step';

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  theorem?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  hint?: string;
  latex?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  theory: string[];
  theorems: string[];
  examples: string[];
  exercises: Exercise[];
  xp: number;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  lessons: Lesson[];
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  completedLessons: string[];
  currentLesson: string | null;
  lastActivityDate: string;
  unitsProgress: {
    [unitId: string]: {
      completed: number;
      total: number;
    };
  };
}

export interface LessonState {
  currentExerciseIndex: number;
  correctAnswers: number;
  wrongAnswers: number;
  hearts: number;
  isComplete: boolean;
}
