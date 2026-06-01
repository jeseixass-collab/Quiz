import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, XCircle, AlertTriangle, ArrowRight, Home, HelpCircle, BookOpen } from 'lucide-react';
import { Question, Difficulty } from '../types';
import { calculateQuestionScore } from '../utils';

interface ActiveQuizProps {
  questions: Question[];
  difficulty: Difficulty;
  onCompleted: (score: number, correctAnswers: number, answersLog: any) => void;
  onQuit: () => void;
}

export function ActiveQuiz({ questions, difficulty, onCompleted, onQuit }: ActiveQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(20); // 20 seconds per question
  const [isTimeOut, setIsTimeOut] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  
  // Track stats for final summary
  const answersLog = useRef<{
    questionId: string;
    selectedOption: number | null;
    isCorrect: boolean;
    timeTaken: number;
  }[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  
  // Clean timer setup
  useEffect(() => {
    // Reset states for a new question
    setSelectedOption(null);
    setTimeRemaining(20);
    setIsTimeOut(false);
    setShowExplanation(false);

    // Start timer ticking
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  const handleTimeOut = () => {
    setIsTimeOut(true);
    setSelectedOption(-1); // special index representing timeout
    setShowExplanation(true);
    
    // Log unanswered/timeout question
    answersLog.current.push({
      questionId: currentQuestion.id,
      selectedOption: null,
      isCorrect: false,
      timeTaken: 20
    });
  };

  const handleSelectOption = (index: number) => {
    if (selectedOption !== null || isTimeOut) return; // already answered
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setSelectedOption(index);
    const isCorrect = index === currentQuestion.correctAnswer;
    const timeTaken = 20 - timeRemaining;
    
    // Calculate and add question score
    const pointsGranted = calculateQuestionScore(isCorrect, timeTaken, difficulty);
    setScore((prev) => prev + pointsGranted);
    
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    answersLog.current.push({
      questionId: currentQuestion.id,
      selectedOption: index,
      isCorrect,
      timeTaken
    });

    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onCompleted(score, correctCount, answersLog.current);
    }
  };

  // Circular timer color states
  const getTimerColorClass = () => {
    if (timeRemaining > 12) return 'stroke-emerald-500';
    if (timeRemaining > 6) return 'stroke-amber-500';
    return 'stroke-rose-500 text-rose-500 animate-pulse';
  };

  const circumference = 2 * Math.PI * 18;
  const strokeDashoffset = circumference - (timeRemaining / 20) * circumference;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Top Header details */}
      <div className="flex justify-between items-center bg-zinc-50/90 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/5 p-4.5 rounded-3xl">
        <div className="flex items-center gap-3">
          <button
            id="quit_quiz_btn"
            onClick={() => {
              if (confirm('Deseja realmente sair do quiz? Seu progresso nesta rodada será perdido.')) {
                onQuit();
              }
            }}
            className="p-2.5 rounded-xl text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-all cursor-pointer"
            title="Abandonar Quiz"
          >
            <Home className="w-4.5 h-4.5" />
          </button>
          
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-mono tracking-widest font-semibold text-zinc-400 dark:text-white/40">
              Questão
            </span>
            <span className="block text-sm font-bold font-mono text-zinc-700 dark:text-[#EDEDED]">
              {String(currentIndex + 1).padStart(2, '0')} de {String(totalQuestions).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Level Indicator Title */}
        <div className="hidden sm:block text-center bg-zinc-100/60 dark:bg-white/5 px-4.5 py-2 rounded-full border border-zinc-200/40 dark:border-white/10">
          <span className="text-[11px] font-mono font-bold tracking-[0.15em] text-zinc-500 dark:text-brand-gold uppercase">
            Nível: {difficulty === 'facil' ? 'Fácil' : difficulty === 'medio' ? 'Médio' : 'Difícil'}
          </span>
        </div>

        {/* Current Score Bubble */}
        <div className="text-right space-y-0.5">
          <span className="text-[10px] uppercase font-mono tracking-widest font-semibold text-zinc-400 dark:text-white/40">
            Pontuação
          </span>
          <span className="block text-base font-bold font-mono text-indigo-600 dark:text-brand-gold">
            {score} <span className="text-xs font-normal text-zinc-400 dark:text-brand-gold/70">pts</span>
          </span>
        </div>
      </div>

      {/* Progress bar with elegant gold line & back-glow */}
      <div className="w-full h-[3px] rounded-full bg-zinc-100 dark:bg-white/5 overflow-hidden">
        <motion.div
          className="h-full bg-[#C5A059]"
          style={{ boxShadow: '0 0 10px rgba(197, 160, 89, 0.5)' }}
          initial={{ width: `${((currentIndex) / totalQuestions) * 100}%` }}
          animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Main Gameplay Screen Card */}
      <div className="relative bg-white dark:bg-[#09090B] border border-zinc-150 dark:border-white/5 rounded-3xl shadow-xl overflow-hidden p-6 sm:p-8">
        
        {/* Category Header & Circular Time indicators */}
        <div className="flex justify-between items-center mb-6">
          <span className="px-3.5 py-1.5 bg-indigo-50/70 dark:bg-white/5 text-indigo-700 dark:text-brand-gold rounded-xl text-[10px] font-mono font-semibold tracking-[0.15em] uppercase border border-indigo-150/50 dark:border-white/10">
            {currentQuestion.category}
          </span>

          {/* Elegant countdown representation */}
          <div className="relative w-11 h-11 flex items-center justify-center bg-zinc-50 dark:bg-white/5 rounded-full border border-zinc-150/45 dark:border-white/10">
            {selectedOption === null && !isTimeOut ? (
              <>
                <svg className="w-11 h-11 -rotate-90">
                  <circle
                    className="stroke-zinc-100 dark:stroke-[#09090B]"
                    strokeWidth="3.5"
                    fill="transparent"
                    r="16"
                    cx="22"
                    cy="22"
                  />
                  <circle
                    className={`${getTimerColorClass()} transition-all duration-1000`}
                    strokeWidth="3"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    r="16"
                    cx="22"
                    cy="22"
                  />
                </svg>
                <span className={`absolute text-xs font-mono font-bold ${timeRemaining <= 5 ? 'text-rose-500' : 'text-zinc-600 dark:text-white/75'}`}>
                  {timeRemaining}
                </span>
              </>
            ) : (
              <div className="p-2 text-zinc-400 dark:text-white/40">
                <Clock className="w-4.5 h-4.5" />
              </div>
            )}
          </div>
        </div>

        {/* Question Text in high serif styling */}
        <h1 className="text-xl sm:text-2xl font-serif leading-relaxed text-zinc-900 dark:text-white mb-8">
          "{currentQuestion.text}"
        </h1>

        {/* Options Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => {
            const isCorrectAnswer = index === currentQuestion.correctAnswer;
            const isSelected = selectedOption === index;
            const hasAnsweringOccurred = selectedOption !== null;

            // Define status coloring classes dynamically
            let optionStyle = 'border-zinc-200 dark:border-white/10 bg-zinc-50/50 hover:bg-zinc-100 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-800 dark:text-[#EDEDED]';
            let iconElement = null;

            // Indicator of dynamic option badge
            let badgeStyle = 'bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-white/40 group-hover:text-brand-gold group-hover:bg-white/10 group-hover:border-brand-gold/30';

            if (hasAnsweringOccurred) {
              if (isCorrectAnswer) {
                optionStyle = 'border-emerald-500 dark:border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-950 dark:text-emerald-400 ring-1 ring-emerald-500/20';
                badgeStyle = 'bg-emerald-500 text-white dark:text-zinc-950';
                iconElement = <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" />;
              } else if (isSelected) {
                optionStyle = 'border-rose-500 dark:border-rose-500 bg-rose-50/70 dark:bg-rose-950/25 text-rose-950 dark:text-rose-400 ring-1 ring-rose-500/20';
                badgeStyle = 'bg-rose-500 text-white dark:text-zinc-950';
                iconElement = <XCircle className="w-4.5 h-4.5 text-rose-500 flex-shrink-0" />;
              } else {
                optionStyle = 'opacity-40 border-zinc-200 dark:border-white/5 bg-zinc-50/20 dark:bg-transparent cursor-not-allowed text-zinc-400';
                badgeStyle = 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 opacity-60';
              }
            }

            return (
              <button
                key={index}
                disabled={hasAnsweringOccurred}
                onClick={() => handleSelectOption(index)}
                className={`group w-full p-5 rounded-xl border text-left text-sm sm:text-base font-semibold tracking-tight flex items-center justify-between gap-3.5 transition-all duration-200 select-none ${
                  !hasAnsweringOccurred ? 'hover:border-brand-gold hover:scale-[1.01] cursor-pointer active:scale-[0.99]' : ''
                } ${optionStyle}`}
              >
                <div className="flex items-center min-w-0">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold mr-4 border border-zinc-200/50 dark:border-white/5 transition-all ${badgeStyle}`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="truncate pr-1 text-sm sm:text-base font-light">{option}</span>
                </div>
                {iconElement}
              </button>
            );
          })}
        </div>

        {/* Interactive Biblical Explanation Block */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-dashed border-zinc-200 dark:border-white/5 pt-5 space-y-3"
            >
              {isTimeOut && (
                <div className="px-4 py-3 bg-amber-50/70 dark:bg-amber-950/20 text-amber-700 dark:text-amber-450 border border-amber-200/55 dark:border-amber-900/40 rounded-2xl flex items-start gap-2 text-xs font-semibold">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Tempo Esgotado! A resposta correta foi revelada por não haver escolha a tempo.
                  </span>
                </div>
              )}

              <div className="px-5 py-4 rounded-2xl bg-indigo-50/40 dark:bg-white/[0.02]/30 dark:bg-brand-gold/5 border border-indigo-100/50 dark:border-brand-gold/20">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#C5A059] dark:text-[#C5A059] flex items-center gap-1.5 mb-2">
                  <BookOpen className="w-4 h-4" />
                  Explicação & Referência Bíblica
                </h4>
                <p className="text-xs sm:text-sm text-zinc-650 dark:text-zinc-300 leading-relaxed font-serif italic">
                  {currentQuestion.explanation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Button at footer */}
        <div className="flex justify-end mt-6.5">
          {showExplanation && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleNext}
              className="px-6 py-2.5 rounded-lg bg-brand-gold hover:bg-[#b08e4d] text-brand-dark font-sans font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:scale-[1.015] active:scale-[0.985] shadow-md shadow-brand-gold/10 transition-all cursor-pointer select-none"
            >
              {currentIndex + 1 < totalQuestions ? (
                <>
                  Próxima Questão <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  Ver Resultados <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
