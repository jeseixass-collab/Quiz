import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Award,
  BookOpen,
  Calendar,
  Share2,
  RefreshCw,
  Edit2,
  ListRestart,
  ArrowRight,
  Sparkles,
  HelpCircle,
  HelpCircle as QuestionIcon,
  Check,
  X,
  Activity
} from 'lucide-react';

import { Difficulty, UserProfile, RankPlayer, QuizSession } from './types';
import { QUESTIONS } from './questions';
import {
  getStoredProfile,
  saveProfile,
  getLeaderboard,
  simulateCompetitorsProgress,
  getSavedTheme,
  saveTheme
} from './utils';
import { ThemeToggle } from './components/ThemeToggle';
import { ProfileModal } from './components/ProfileModal';
import { ShareModal } from './components/ShareModal';
import { Leaderboard } from './components/Leaderboard';
import { ActiveQuiz } from './components/ActiveQuiz';
import { AuthModal } from './components/AuthModal';
import { auth, getProfileFromCloud, saveProfileToCloud } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
// @ts-ignore
import lionBg from './assets/images/lion_bg_1780338583567.png';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(getSavedTheme);

  // User & Ranking states
  const [userProfile, setUserProfile] = useState<UserProfile>(getStoredProfile);
  const [leaderboard, setLeaderboard] = useState<RankPlayer[]>([]);
  
  // Game states
  const [gameState, setGameState] = useState<'dashboard' | 'playing' | 'completed'>('dashboard');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('facil');
  const [activeSession, setActiveSession] = useState<QuizSession | null>(null);
  
  // Modal states
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Stats from last round
  const [lastRoundStats, setLastRoundStats] = useState<{
    score: number;
    correctDetails: number;
    total: number;
    answersLog: any[];
  } | null>(null);

  // Sync auth state with Firebase Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setCurrentUser(fbUser);
      if (fbUser) {
        // Encontra o perfil na nuvem
        const cloudProfile = await getProfileFromCloud(fbUser.uid);
        if (cloudProfile) {
          setUserProfile(cloudProfile);
          saveProfile(cloudProfile);
        } else {
          // Salva progresso atual local na nuvem pela primeira vez
          const localProfile = getStoredProfile();
          await saveProfileToCloud(fbUser.uid, localProfile);
          setUserProfile(localProfile);
        }
      } else {
        // Usa o perfil local se o usuário sair
        const localProfile = getStoredProfile();
        setUserProfile(localProfile);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync theme class on HTML/Body element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Load initial Leaderboard
  useEffect(() => {
    setLeaderboard(getLeaderboard(userProfile));
  }, [userProfile]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSaveProfile = async (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    saveProfile(updatedProfile);
    if (currentUser) {
      await saveProfileToCloud(currentUser.uid, updatedProfile);
    }
    // Simulates dynamic competitors to update their rankings to stay lively
    simulateCompetitorsProgress();
  };

  const handleResetLeaderboard = async () => {
    // Clear custom leaderboard in localStorage and reset user profile scores too
    localStorage.removeItem('quiz_biblico_leaderboard_v1');
    const resetProfile: UserProfile = {
      ...userProfile,
      totalPoints: 0,
      quizzesCompleted: 0,
      highScores: { facil: 0, medio: 0, dificil: 0 }
    };
    setUserProfile(resetProfile);
    saveProfile(resetProfile);
    if (currentUser) {
      await saveProfileToCloud(currentUser.uid, resetProfile);
    }
  };

  const startQuiz = (difficulty: Difficulty) => {
    // Collect questions belonging to the selected difficulty
    const pool = QUESTIONS.filter((q) => q.difficulty === difficulty);
    
    // Shuffle and pick 8 randomized questions so play stays dynamic
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, 8);

    setActiveSession({
      questions: selectedQuestions,
      currentQuestionIndex: 0,
      score: 0,
      timeSpent: 0,
      answers: [],
      isCompleted: false
    });
    setSelectedDifficulty(difficulty);
    setGameState('playing');
  };

  const handleQuizCompleted = async (finalScore: number, correctAnswers: number, answersLog: any[]) => {
    // Trigger celebratory confetti if they answered at least half correct
    if (correctAnswers >= 4) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }

    // Save round statistics for the completion card
    setLastRoundStats({
      score: finalScore,
      correctDetails: correctAnswers,
      total: 8,
      answersLog
    });

    // Update user profile high scores and cumulative points
    const updatedHighScores = { ...userProfile.highScores };
    if (finalScore > updatedHighScores[selectedDifficulty]) {
      updatedHighScores[selectedDifficulty] = finalScore;
    }

    const updatedProfile: UserProfile = {
      ...userProfile,
      totalPoints: userProfile.totalPoints + finalScore,
      quizzesCompleted: userProfile.quizzesCompleted + 1,
      highScores: updatedHighScores,
      lastPlayed: new Date().toISOString()
    };

    setUserProfile(updatedProfile);
    saveProfile(updatedProfile);
    if (currentUser) {
      await saveProfileToCloud(currentUser.uid, updatedProfile);
    }

    // Simulate community players progressing to keep competition dynamic
    simulateCompetitorsProgress();

    // Pivot state
    setGameState('completed');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-dark text-zinc-900 dark:text-[#EDEDED] font-sans transition-colors duration-300 relative">
      
      {/* Background Wallpaper/Watermark (Leão de Judá com Coroa de Espinhos) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Subtle radial and linear gradient overlay to blend perfectly with slate-50/brand-dark color schemes */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 via-slate-50/90 to-slate-50 dark:from-brand-dark/60 dark:via-brand-dark/90 dark:to-brand-dark z-10" />
        <img
          src={lionBg}
          alt="Leão de Judá"
          className="w-full h-full object-cover object-center opacity-[0.06] dark:opacity-[0.14] scale-102 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Navigation Row */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#09090B]/85 backdrop-blur-md border-b border-zinc-150 dark:border-white/5 py-4.5 px-4 sm:px-8 select-none">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          
          {/* Logo with serif/Biblical aesthetics */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 dark:bg-[#C5A059] flex items-center justify-center text-white dark:text-[#09090B] shadow-md shadow-indigo-600/20 dark:shadow-brand-gold/15 transition-all">
              <span className="font-serif font-black text-lg">J.S</span>
            </div>
            <div>
              <h1 className="text-xs tracking-[0.35em] text-[#C5A059] font-bold uppercase mb-0.5">
                Quiz
              </h1>
              <span className="text-base font-serif italic text-zinc-500 dark:text-white block leading-none">
                Sabedoria & Fé
              </span>
            </div>
          </div>

          {/* User profile controls & theme toggle */}
          <div className="flex items-center gap-2.5">
            {currentUser ? (
              <button
                onClick={() => {
                  if (confirm(`Deseja sair da sua conta sincronizada (${currentUser.email})? O seu progresso local continuará salvo.`)) {
                    auth.signOut();
                  }
                }}
                className="px-3 py-2 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 dark:border-emerald-500/10 hover:border-rose-500/30 text-emerald-600 dark:text-emerald-400 hover:text-rose-500 flex items-center gap-2 transition-all cursor-pointer text-xs font-bold uppercase tracking-wider"
                title={`Sincronizado como ${currentUser.email}. Clique para sair.`}
              >
                <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                <span className="hidden md:inline">Nuvem Ativa</span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="px-3 py-2 rounded-xl bg-[#C5A059]/10 hover:bg-[#C5A059]/20 border border-[#C5A059]/30 hover:border-[#C5A059] text-[#C5A059] flex items-center gap-2 transition-all cursor-pointer text-xs font-bold uppercase tracking-wider font-serif"
                title="Conecte sua conta para salvar seu progresso na nuvem"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Sincronizar</span>
              </button>
            )}

            <button
              id="edit_profile_btn"
              onClick={() => setIsProfileOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-zinc-200/50 dark:border-white/10 text-zinc-750 dark:text-[#EDEDED] flex items-center gap-2.5 transition-all duration-200 cursor-pointer text-xs font-semibold shadow-2xs hover:scale-102 hover:border-[#C5A059]/40"
              title="Ajustar Perfil"
            >
              <span className="text-base leading-none select-none">{userProfile.avatar}</span>
              <span className="max-w-24 truncate">{userProfile.username}</span>
              <Edit2 className="w-3.5 h-3.5 opacity-60" />
            </button>

            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 md:p-8">
        <AnimatePresence mode="wait">
          
          {/* 1. STATE: WELCOME / DASHBOARD */}
          {gameState === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              
              {/* Left Column: Game Options & Hero info */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Hero banner card */}
                <div className="relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-white/[0.03] p-6 sm:p-8 text-zinc-900 dark:text-white border border-zinc-250 dark:border-white/5 shadow-md select-none">
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#C5A059]/5 blur-2xl font-serif pointer-events-none" />
                  <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-indigo-500/5 dark:bg-amber-600/5 blur-2xl font-serif pointer-events-none" />
                  
                  <div className="relative flex flex-col justify-between h-full space-y-5">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C5A059]/10 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase text-[#C5A059] border border-[#C5A059]/25">
                        <Sparkles className="w-3 h-3" /> Edição 2026 Ativa
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-serif leading-snug pt-1 text-zinc-100 dark:text-white">
                        Aprofunde seu Conhecimento <br />nas Sagradas Escrituras
                      </h2>
                    </div>
                    
                    <p className="text-xs sm:text-sm text-zinc-300 dark:text-white/70 leading-relaxed font-light">
                      Desafie-se em questionários teológicos refinados criados com base nas Escrituras Sagradas. Acumule pontos semanais com bônus de rapidez e compita na liga nacional de sabedoria.
                    </p>

                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-200/50 dark:border-white/5 text-zinc-500 dark:text-white/40 text-xs">
                      <div>
                        <span className="block text-zinc-100 dark:text-white font-serif font-black text-lg">
                          {QUESTIONS.length}
                        </span>
                        Questões Ativas
                      </div>
                      <div>
                        <span className="block text-zinc-100 dark:text-white font-serif font-black text-lg">
                          {userProfile.quizzesCompleted}
                        </span>
                        Quizzes Jogados
                      </div>
                      <div>
                        <span className="block text-zinc-100 dark:text-white font-serif font-black text-lg">
                          {userProfile.totalPoints} <span className="text-xs text-[#C5A059] font-sans">pts</span>
                        </span>
                        Sua Pontuação
                      </div>
                    </div>
                  </div>
                </div>

                {!currentUser && (
                  <div className="p-4 bg-[#C5A059]/5 border border-[#C5A059]/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 select-none">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#C5A059]/10 text-[#C5A059]">
                        <Activity className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-serif font-bold text-zinc-850 dark:text-[#C5A059]">
                          Sincronizar Progresso com a Nuvem?
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-white/40">
                          Crie um usuário gratuito para salvar suas fases, pontuação e histórico teológico.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsAuthOpen(true)}
                      className="w-full sm:w-auto px-4 py-2 bg-[#C5A059] hover:bg-[#b08e4d] text-brand-dark rounded-lg text-xs font-bold uppercase tracking-wider transition-all scale-102 hover:scale-105 cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      Criar Usuário <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Difficulty Levels selection list */}
                <div className="space-y-4">
                  <h3 className="text-[11px] font-sans font-bold tracking-[0.25em] text-[#C5A059] dark:text-[#C5A059] uppercase">
                    Selecione um Nível de Dificuldade
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    
                    {/* FACIL */}
                    <div className="relative overflow-hidden group bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-3xs hover:border-[#C5A059]/30 transition-all duration-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-100/40 dark:border-emerald-500/20">
                            Fácil
                          </span>
                          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400 dark:text-white/30">
                            +100 base pts
                          </span>
                        </div>
                        <h4 className="text-base font-serif font-semibold text-zinc-800 dark:text-[#EDEDED] pt-1">
                          Iniciante dos Estudos
                        </h4>
                        <p className="text-xs font-light text-zinc-500 dark:text-white/50 leading-relaxed max-w-sm">
                          Perguntas fundamentais sobre personagens icônicos e relatos bíblicos clássicos. Excelente para aquecer.
                        </p>
                      </div>

                      <button
                        onClick={() => startQuiz('facil')}
                        className="py-2.5 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] uppercase tracking-widest font-bold shadow-xs hover:scale-[1.015] active:scale-[0.985] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Começar <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* MEDIO */}
                    <div className="relative overflow-hidden group bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-3xs hover:border-[#C5A059]/30 transition-all duration-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-brand-gold/10 text-[#C5A059] dark:text-brand-gold font-bold border border-amber-100/45 dark:border-brand-gold/25">
                            Médio
                          </span>
                          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400 dark:text-white/30">
                            +150 base pts
                          </span>
                        </div>
                        <h4 className="text-base font-serif font-semibold text-zinc-800 dark:text-[#EDEDED] pt-1">
                          Estudante das Escrituras
                        </h4>
                        <p className="text-xs font-light text-zinc-500 dark:text-white/50 leading-relaxed max-w-sm">
                          Conhecimento intermediário englobando os ministérios apostólicos, milagres cristãos, epístolas e provérbios.
                        </p>
                      </div>

                      <button
                        onClick={() => startQuiz('medio')}
                        className="py-2.5 px-5 rounded-lg bg-[#C5A059] hover:bg-[#b08e4d] text-brand-dark text-[10px] uppercase tracking-widest font-bold shadow-xs hover:scale-[1.015] active:scale-[0.985] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Começar <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* DIFICIL */}
                    <div className="relative overflow-hidden group bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-3xs hover:border-[#C5A059]/30 transition-all duration-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/25 text-rose-600 dark:text-rose-400 font-bold border border-rose-100/35 dark:border-rose-500/20">
                            Difícil
                          </span>
                          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-zinc-400 dark:text-white/30">
                            +200 base pts
                          </span>
                        </div>
                        <h4 className="text-base font-serif font-semibold text-zinc-800 dark:text-[#EDEDED] pt-1">
                          Teólogo Acadêmico
                        </h4>
                        <p className="text-xs font-light text-zinc-500 dark:text-white/50 leading-relaxed max-w-sm">
                          Questões profundas da hermenêutica, passagens raras, profecias de Daniel e Apocalipse, e contextos em hebraico/aramaico.
                        </p>
                      </div>

                      <button
                        onClick={() => startQuiz('dificil')}
                        className="py-2.5 px-5 rounded-lg bg-zinc-800 hover:bg-zinc-750 dark:bg-rose-750 dark:hover:bg-rose-700 text-white text-[10px] uppercase tracking-widest font-bold shadow-xs hover:scale-[1.015] active:scale-[0.985] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Começar <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>

              </div>

              {/* Right Column: Weekly ranking */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200/60 dark:border-white/5 pb-3.5 h-12 select-none font-serif">
                  <div className="flex items-center gap-2.5 text-zinc-800 dark:text-brand-gold">
                    <Trophy className="w-5 h-5" />
                    <h2 className="text-base font-bold tracking-wider uppercase">Ranking Semanal</h2>
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest font-semibold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2.5 py-1 rounded-full">
                    Liga de Fé
                  </span>
                </div>

                <Leaderboard
                  players={leaderboard}
                  userProfile={userProfile}
                  onReset={handleResetLeaderboard}
                />
              </div>

            </motion.div>
          )}

          {/* 2. STATE: PLAYING ACTIVE QUIZ */}
          {gameState === 'playing' && activeSession && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="py-4"
            >
              <ActiveQuiz
                questions={activeSession.questions}
                difficulty={selectedDifficulty}
                onCompleted={handleQuizCompleted}
                onQuit={() => setGameState('dashboard')}
              />
            </motion.div>
          )}

          {/* 3. STATE: QUIZ COMPLETED */}
          {gameState === 'completed' && lastRoundStats && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              
              {/* Performance header display card */}
              <div className="bg-white dark:bg-[#09090B] border border-zinc-150 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-zinc-300 dark:text-brand-gold/5 font-serif select-none pointer-events-none">
                  <Award className="w-44 h-44" />
                </div>

                <div className="flex flex-col items-center justify-center space-y-3.5">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 dark:bg-brand-gold/15 text-[#C5A059] flex items-center justify-center shadow-xs select-none">
                    <Trophy className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-serif font-black text-zinc-950 dark:text-white">
                      Quiz Concluído!
                    </h2>
                    <span className="text-[10px] tracking-widest font-mono uppercase text-zinc-400 dark:text-brand-gold font-bold">
                      Nível: {selectedDifficulty === 'facil' ? 'Fácil 🌱' : selectedDifficulty === 'medio' ? 'Médio 📖' : 'Difícil 🛡️'}
                    </span>
                  </div>
                </div>

                {/* Accuracy and score displays */}
                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                  <div className="p-4 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-150 dark:border-white/5 rounded-2xl">
                    <span className="block text-[10px] font-mono tracking-widest text-zinc-400 dark:text-white/40 uppercase mb-1">
                      Acertos
                    </span>
                    <span className="text-xl font-bold font-mono text-emerald-500">
                      {lastRoundStats.correctDetails} / {lastRoundStats.total}
                    </span>
                  </div>
                  <div className="p-4 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-150 dark:border-white/5 rounded-2xl">
                    <span className="block text-[10px] font-mono tracking-widest text-zinc-400 dark:text-white/40 uppercase mb-1">
                      Pontos Ganhos
                    </span>
                    <span className="text-xl font-bold font-mono text-indigo-600 dark:text-brand-gold">
                      +{lastRoundStats.score} <span className="text-xs font-normal">pts</span>
                    </span>
                  </div>
                </div>

                {/* Actions banner */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                  <button
                    onClick={() => setIsShareOpen(true)}
                    className="py-2.5 px-5 rounded-lg bg-[#C5A059] hover:bg-[#b08e4d] text-brand-dark font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-xs hover:scale-[1.015] active:scale-[0.985] transition-all cursor-pointer select-none"
                  >
                    <Share2 className="w-4 h-4" /> Compartilhar Pontos
                  </button>
                  <button
                    onClick={() => startQuiz(selectedDifficulty)}
                    className="py-2.5 px-5 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-[#EDEDED] bg-zinc-50 hover:bg-zinc-100 dark:bg-white/5 dark:hover:bg-white/10 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.015] active:scale-[0.985] transition-all cursor-pointer select-none"
                  >
                    <RefreshCw className="w-4 h-4" /> Jogar Novamente
                  </button>
                  <button
                    onClick={() => setGameState('dashboard')}
                    className="py-2.5 px-5 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-[#EDEDED] bg-zinc-50 hover:bg-zinc-100 dark:bg-white/[0.02] dark:hover:bg-white/10 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.015] active:scale-[0.985] transition-all cursor-pointer select-none"
                  >
                    Menu Inicial
                  </button>
                </div>
              </div>

              {/* Collapsible details of answered questions */}
              <div className="bg-white dark:bg-[#09090B] border border-zinc-150 dark:border-white/5 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
                <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/5 pb-3.5 select-none font-serif">
                  <BookOpen className="w-5 h-5 text-brand-gold" />
                  <h3 className="text-base font-bold text-zinc-800 dark:text-[#C5A059] tracking-wider uppercase">
                    Revisão Teológica
                  </h3>
                </div>

                <div className="space-y-4">
                  {lastRoundStats.answersLog.map((logItem, idx) => {
                    const matchedQuestion = activeSession?.questions.find((q) => q.id === logItem.questionId);
                    if (!matchedQuestion) return null;

                    return (
                      <div
                        key={logItem.questionId}
                        className="p-5 bg-zinc-50 dark:bg-white/[0.02]/35 border border-zinc-150 dark:border-white/5 rounded-2xl space-y-3"
                      >
                        {/* Question label & status badge */}
                        <div className="flex items-start justify-between gap-3 select-none">
                          <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#C5A059]">
                            Questão {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                            logItem.isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-100/40 dark:border-emerald-500/20'
                              : 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 border-rose-100/40 dark:border-rose-500/20'
                          }`}>
                            {logItem.isCorrect ? 'Correta' : 'Incorreta'}
                          </span>
                        </div>

                        {/* Title of question */}
                        <h4 className="text-sm sm:text-base font-serif font-medium text-zinc-900 dark:text-white">
                          "{matchedQuestion.text}"
                        </h4>

                        {/* Answers comparison panel */}
                        <div className="text-xs space-y-1.5 pt-1">
                          <p className="text-zinc-500 dark:text-white/50 flex items-center gap-1.5">
                            <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/5 border border-zinc-200/40 dark:border-white/5">
                              Sua Escolha:
                            </span>
                            <span className={logItem.isCorrect ? 'text-emerald-600 dark:text-emerald-450 font-medium' : 'text-rose-500 dark:text-rose-400 font-medium'}>
                              {logItem.selectedOption !== null && logItem.selectedOption !== -1
                                ? matchedQuestion.options[logItem.selectedOption]
                                : 'Nenhuma (Tempo esgotado)'}
                            </span>
                          </p>

                          {!logItem.isCorrect && (
                            <p className="text-zinc-500 dark:text-white/50 flex items-center gap-1.5">
                              <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/5 border border-zinc-200/40 dark:border-white/5">
                                Gabarito:
                              </span>
                              <span className="text-emerald-600 dark:text-emerald-450 font-bold">
                                {matchedQuestion.options[matchedQuestion.correctAnswer]}
                              </span>
                            </p>
                          )}
                        </div>

                        {/* Reference detailed explanatory banner */}
                        <div className="p-4 bg-zinc-100/60 dark:bg-white/5 rounded-xl text-xs text-zinc-650 dark:text-white/70 italic font-serif leading-relaxed border border-zinc-200/30 dark:border-white/5">
                          "{matchedQuestion.explanation}"
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Credentials */}
      <footer className="py-12 text-center text-[10px] text-zinc-450 dark:text-white/20 tracking-widest font-mono select-none uppercase space-y-2 border-t border-dashed border-zinc-200 dark:border-white/5 mt-12 bg-zinc-100/20 dark:bg-[#09090B]/40">
        <p>© 2026 BIBLIOTHECA SYSTEM. TODOS OS DIREITOS RESERVADOS.</p>
        <p className="text-[9px] dark:text-[#C5A059]/50 tracking-[0.25em]">SOPHISTICATED DESIGN EDITION • SABEDORIA & FÉ</p>
      </footer>

      {/* Modals stack */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        currentProfile={userProfile}
        onSave={handleSaveProfile}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {lastRoundStats && (
        <ShareModal
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
          userProfile={userProfile}
          score={lastRoundStats.score}
          correctAnswers={lastRoundStats.correctDetails}
          totalQuestions={lastRoundStats.total}
          difficulty={selectedDifficulty}
        />
      )}

      </div>
    </div>
  );
}
