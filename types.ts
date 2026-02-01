
export type TrainingLevel = 'Básico' | 'Intermediário' | 'Profissional';

export interface Punch {
  id: string;
  name: string;
  description: string;
  level: TrainingLevel;
  svgPath: string;
  tips: string[];
}

export interface Combo {
  id: string;
  name: string;
  sequence: string[];
  description: string;
  level: TrainingLevel;
}

export interface LessonSection {
  title: string;
  content: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'técnica' | 'combate' | 'físico';
  description: string;
  sections: LessonSection[];
}

export interface WorkoutPlan {
  title: string;
  exercises: {
    name: string;
    duration: string;
    description: string;
  }[];
  totalCalories: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
