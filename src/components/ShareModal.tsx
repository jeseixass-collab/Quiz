import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, MessageCircle, Send, Award, Calendar } from 'lucide-react';
import { Difficulty, UserProfile } from '../types';
import { getShareMessages } from '../utils';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  difficulty: Difficulty;
}

export function ShareModal({
  isOpen,
  onClose,
  userProfile,
  score,
  correctAnswers,
  totalQuestions,
  difficulty
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Retrieve message formats
  const shares = getShareMessages(score, correctAnswers, totalQuestions, difficulty);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shares.rawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const diffLabels: Record<Difficulty, { label: string; color: string }> = {
    facil: { label: 'Iniciante / Fácil', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-450 border-emerald-200' },
    medio: { label: 'Discípulo / Médio', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-450 border-amber-200' },
    dificil: { label: 'Teólogo / Difícil', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-450 border-indigo-200' }
  };

  const diffInfo = diffLabels[difficulty];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md bg-white dark:bg-[#09090B] border border-zinc-250 dark:border-white/5 rounded-3xl shadow-2xl p-6 overflow-hidden text-zinc-800 dark:text-[#EDEDED]"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-serif font-black tracking-wider text-zinc-950 dark:text-[#C5A059] uppercase">
              Compartilhar Pontuação
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-650 dark:hover:text-zinc-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Compartilhamento Visual Card */}
          <div className="relative p-5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/50 dark:border-white/5 shadow-inner overflow-hidden mb-5">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-indigo-500 dark:text-[#C5A059] pointer-events-none">
              <Award className="w-48 h-48 -rotate-12" />
            </div>

            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <span className="text-3xl select-none">{userProfile.avatar}</span>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-zinc-800 dark:text-zinc-200">
                    {userProfile.username}
                  </h3>
                  <span className="text-[10px] text-[#C5A059] dark:text-[#C5A059] font-mono font-semibold uppercase tracking-widest flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Quiz Bíblico Semanal
                  </span>
                </div>
              </div>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${diffInfo.color} font-mono uppercase tracking-wider`}>
                {diffInfo.label}
              </span>
            </div>

            <div className="space-y-3.5 pt-2">
              <div className="flex justify-between items-center border-b border-dashed border-zinc-200 dark:border-white/5 pb-2">
                <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">Pontos Adquiridos</span>
                <span className="text-xl font-bold font-mono text-indigo-600 dark:text-brand-gold">
                  +{score} pts
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-dashed border-zinc-200 dark:border-white/5 pb-2">
                <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">Porcentagem de Acertos</span>
                <span className="text-base font-bold font-mono text-emerald-500">
                  {Math.round((correctAnswers / totalQuestions) * 100)}% ({correctAnswers}/{totalQuestions})
                </span>
              </div>
              <div className="flex justify-between items-center bg-zinc-100/50 dark:bg-white/[0.02]/35 p-2.5 rounded-xl text-[11px] text-zinc-550 dark:text-white/40">
                <span>Plataforma:</span>
                <span className="font-mono text-zinc-400 dark:text-white/30 select-none">quizbiblico.run</span>
              </div>
            </div>
          </div>

          {/* Social Platform Grid buttons */}
          <div className="space-y-3">
            <span className="block text-[10px] font-mono font-bold tracking-widest text-zinc-400 uppercase text-center mb-1">
              Divulgar nas Redes
            </span>

            <div className="grid grid-cols-3 gap-2">
              {/* WhatsApp */}
              <a
                href={shares.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest transition-all flex flex-col items-center justify-center gap-1.5 border border-emerald-100/30 text-center scale-98 active:scale-95"
              >
                <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/60 rounded-md">
                  <MessageCircle className="w-5 h-5 fill-current" />
                </div>
                WhatsApp
              </a>

              {/* Twitter / X */}
              <a
                href={shares.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-lg bg-zinc-50 hover:bg-zinc-100 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200 text-[10px] font-bold uppercase tracking-widest transition-all flex flex-col items-center justify-center gap-1.5 border border-zinc-200/20 dark:border-white/5 text-center scale-98 active:scale-95"
              >
                <div className="p-1.5 bg-zinc-200 dark:bg-white/10 rounded-md">
                  <span className="w-5 h-5 font-black font-serif text-center flex items-center justify-center">X</span>
                </div>
                X (Twitter)
              </a>

              {/* Telegram */}
              <a
                href={shares.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-lg bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/20 dark:hover:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-[10px] font-bold uppercase tracking-widest transition-all flex flex-col items-center justify-center gap-1.5 border border-sky-100/30 text-center scale-98 active:scale-95"
              >
                <div className="p-1.5 bg-sky-100 dark:bg-sky-900/60 rounded-md">
                  <Send className="w-5 h-5" />
                </div>
                Telegram
              </a>
            </div>

            {/* Copy Clipboard button */}
            <button
              onClick={handleCopy}
              className={`w-full py-2.5 px-4 rounded-lg font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xs ${
                copied
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-brand-gold hover:bg-[#b08e4d] text-brand-dark'
              } hover:scale-[1.015] active:scale-[0.985] cursor-pointer mt-2`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" /> Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copiar Resultados
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
