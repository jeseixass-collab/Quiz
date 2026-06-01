export type Difficulty = 'facil' | 'medio' | 'dificil';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  explanation: string;   // Scripture reference & detail
  difficulty: Difficulty;
  category: string;
}

export interface UserProfile {
  username: string;
  avatar: string; // Emoji
  highScores: Record<Difficulty, number>;
  totalPoints: number;
  quizzesCompleted: number;
  lastPlayed: string; // ISO String
}

export interface RankPlayer {
  id: string;
  username: string;
  avatar: string;
  points: number;
  isCurrentUser?: boolean;
  tendency: 'up' | 'down' | 'stable';
}

export interface QuizSession {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  timeSpent: number; // in seconds
  answers: {
    questionId: string;
    selectedOption: number;
    isCorrect: boolean;
    timeTaken: number;
  }[];
  isCompleted: boolean;
}
