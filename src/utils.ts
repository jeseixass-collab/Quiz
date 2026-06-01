import { Difficulty, RankPlayer, UserProfile } from './types';

// Standard storage keys
const PROFILE_KEY = 'quiz_biblico_profile';
const LEADERBOARD_KEY = 'quiz_biblico_leaderboard_v1';
const THEME_KEY = 'quiz_biblico_theme';

// Avatars options for the profile
export const AVATAR_OPTIONS = [
  '📖', '🕊️', '🛡️', '👑', '🦁', '🕯️', '🍇', '🎺', '🐟', '⛵', '🔥', '🐫', '🏹', '✨'
];

// Initial pre-populated ranking list to provide a fun sense of competition
export const INITIAL_LEADERBOARD_PLAYERS: Omit<RankPlayer, 'isCurrentUser'>[] = [
  { id: 'p1', username: 'Lucas_Escriba', avatar: '📖', points: 2850, tendency: 'stable' },
  { id: 'p2', username: 'Sara_Fidelis', avatar: '🕊️', points: 2450, tendency: 'up' },
  { id: 'p3', username: 'Daniel_Profeta', avatar: '🦁', points: 2100, tendency: 'down' },
  { id: 'p4', username: 'Ester_Rainha', avatar: '👑', points: 1850, tendency: 'up' },
  { id: 'p5', username: 'Davi_Funda', avatar: '🛡️', points: 1500, tendency: 'stable' },
  { id: 'p6', username: 'Timoteo_Jovem', avatar: '🕯️', points: 1100, tendency: 'up' },
  { id: 'p7', username: 'Noe_Arca', avatar: '⛵', points: 800, tendency: 'down' },
  { id: 'p8', username: 'Rute_Fid', avatar: '🌾', points: 450, tendency: 'stable' },
];

// Helper to load or initialize user profile
export function getStoredProfile(): UserProfile {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error reading index from localStorage', e);
  }

  // Fallback defaults
  const newProfile: UserProfile = {
    username: 'Explorador',
    avatar: '📖',
    highScores: {
      facil: 0,
      medio: 0,
      dificil: 0
    },
    totalPoints: 0,
    quizzesCompleted: 0,
    lastPlayed: new Date().toISOString()
  };
  saveProfile(newProfile);
  return newProfile;
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Error saving profile', e);
  }
}

// Get the weekly board, combining local mock players and current user
export function getLeaderboard(userProfile: UserProfile): RankPlayer[] {
  let list: Omit<RankPlayer, 'isCurrentUser'>[] = [];
  try {
    const stored = localStorage.getItem(LEADERBOARD_KEY);
    if (stored) {
      list = JSON.parse(stored);
    } else {
      list = [...INITIAL_LEADERBOARD_PLAYERS];
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(list));
    }
  } catch (e) {
    list = [...INITIAL_LEADERBOARD_PLAYERS];
  }

  // Transform to RankPlayer and insert the current user
  const userRankPlayer: RankPlayer = {
    id: 'current_user',
    username: userProfile.username || 'Você',
    avatar: userProfile.avatar || '📖',
    points: userProfile.totalPoints,
    isCurrentUser: true,
    tendency: 'up'
  };

  const fullList = [...list.filter(p => p.id !== 'current_user'), userRankPlayer];
  
  // Sort descending by points
  fullList.sort((a, b) => b.points - a.points);
  
  return fullList as RankPlayer[];
}

// Simulates ranking progress as user plays to keep it dynamic
export function simulateCompetitorsProgress(): void {
  try {
    const stored = localStorage.getItem(LEADERBOARD_KEY);
    const list: RankPlayer[] = stored ? JSON.parse(stored) : [...INITIAL_LEADERBOARD_PLAYERS];
    
    // Add small random points (e.g. 50 - 150) to 2-3 random players
    const updatedList = list.map(player => {
      // 35% chance to score points in simulation
      if (Math.random() < 0.35) {
        const addedValue = Math.floor(Math.random() * 120) + 30;
        const newPoints = player.points + addedValue;
        const previousPoints = player.points;
        return {
          ...player,
          points: newPoints,
          tendency: addedValue > 60 ? 'up' as const : 'stable' as const
        };
      }
      return player;
    });

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updatedList));
  } catch (e) {
    console.error('Error simulating progress', e);
  }
}

// Calculate score for individual questions
export function calculateQuestionScore(
  isCorrect: boolean,
  timeTaken: number, // in seconds, max e.g. 15 or 30 or whatever
  difficulty: Difficulty
): number {
  if (!isCorrect) return 0;

  // Base points per difficulty
  let basePoints = 100;
  if (difficulty === 'medio') basePoints = 150;
  if (difficulty === 'dificil') basePoints = 200;

  // Time bonus (faster answers get up to 50 additional points)
  // Max time bonus if answered under 3 seconds, decaying to 0 at 20 seconds.
  const timeLimit = 20;
  let timeBonus = 0;
  
  if (timeTaken <= 3) {
    timeBonus = 50;
  } else if (timeTaken < timeLimit) {
    const ratio = (timeLimit - timeTaken) / (timeLimit - 3);
    timeBonus = Math.round(ratio * 50);
  }

  return basePoints + timeBonus;
}

// Social Sharing Logic
export function getShareMessages(score: number, correctCount: number, totalCount: number, difficulty: Difficulty) {
  const diffLabels: Record<Difficulty, string> = {
    facil: 'Fácil 🌱',
    medio: 'Médio 📖',
    dificil: 'Difícil 🛡️'
  };

  const text = `📖 Quiz Bíblico Interativo 📖\n` +
               `Desafiei meus conhecimentos bíblicos no nível ${diffLabels[difficulty]}!\n` +
               `🎯 Pontuação final: ${score} pontos\n` +
               `✅ Respostas corretas: ${correctCount}/${totalCount}\n` +
               `Deseja testar sua sabedoria também? Jogue agora!`;

  const url = window.location.href;
  const encodedText = encodeURIComponent(text + '\n' + url);

  return {
    rawText: text,
    whatsappUrl: `https://api.whatsapp.com/send?text=${encodedText}`,
    twitterUrl: `https://twitter.com/intent/tweet?text=${encodedText}`,
    telegramUrl: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
  };
}

// Theme storage logic
export function getSavedTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    // Prefers dark mode by default if user system is dark
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch (e) {}
  return 'dark'; // We default to dark mode for a premium modern feel
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
}
