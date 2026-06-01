import React from 'react';
import { motion } from 'motion/react';
import { Trophy, ArrowUp, ArrowDown, Minus, Info, RefreshCw } from 'lucide-react';
import { RankPlayer, UserProfile } from '../types';

interface LeaderboardProps {
  players: RankPlayer[];
  userProfile: UserProfile;
  onReset: () => void;
}

export function Leaderboard({ players, userProfile, onReset }: LeaderboardProps) {
  const userRankIndex = players.findIndex(p => p.isCurrentUser);
  const userRank = userRankIndex !== -1 ? userRankIndex + 1 : null;
  const leadScore = players[0]?.points || 0;
  const userScore = userProfile.totalPoints;
  const distanceToLead = leadScore - userScore > 0 ? leadScore - userScore : 0;

  return (
    <div className="w-full space-y-6">
      {/* Short Dynamic Competition Stats Widget */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-150 dark:border-white/5 text-center">
          <span className="block text-[10px] font-sans font-medium tracking-[0.1em] text-zinc-400 dark:text-white/40 uppercase mb-1">
            Sua Posição
          </span>
          <span className="text-xl font-bold font-mono text-zinc-800 dark:text-brand-gold">
            {userRank ? `#${userRank}` : 'Off'}
          </span>
        </div>
        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-150 dark:border-white/5 text-center">
          <span className="block text-[10px] font-sans font-medium tracking-[0.1em] text-zinc-400 dark:text-white/40 uppercase mb-1">
            Seus Pontos
          </span>
          <span className="text-xl font-bold font-mono text-zinc-800 dark:text-brand-gold">
            {userScore}
          </span>
        </div>
        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-150 dark:border-white/5 text-center">
          <span className="block text-[10px] font-sans font-medium tracking-[0.1em] text-zinc-400 dark:text-white/40 uppercase mb-1">
            Meta Líder
          </span>
          <span className="text-xl font-bold font-mono text-zinc-800 dark:text-[#C5A059]">
            {distanceToLead > 0 ? `+${distanceToLead}` : 'Líder!'}
          </span>
        </div>
      </div>

      {/* Leaderboard Entries List */}
      <div className="rounded-3xl bg-zinc-50/50 dark:bg-white/[0.02]/30 border border-zinc-155 dark:border-white/10 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-zinc-155 dark:border-white/10 flex justify-between items-center bg-zinc-100/40 dark:bg-white/[0.03]/50">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-white/40">Competidor</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-white/40 text-right">Acúmulo</span>
        </div>

        <div className="divide-y divide-zinc-150 dark:divide-white/5 max-h-96 overflow-y-auto">
          {players.map((player, index) => {
            const position = index + 1;
            const isUser = player.isCurrentUser;

            // Highlight backgrounds
            let rowStyle = 'hover:bg-zinc-100/35 dark:hover:bg-white/[0.02]';
            if (isUser) {
              rowStyle = 'bg-zinc-100/40 dark:bg-white/[0.05] border-l-4 border-l-[#C5A059] select-none';
            }

            // Podium numbers or medal styles
            let rankElement;
            if (position === 1) {
              rankElement = <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 flex items-center justify-center text-[10px] font-bold text-[#C5A059] shadow-xs">1</div>;
            } else if (position === 2) {
              rankElement = <div className="w-8 h-8 rounded-full bg-zinc-200/50 dark:bg-white/5 border border-zinc-300 dark:border-white/10 flex items-center justify-center text-[10px] font-bold text-zinc-500 dark:text-white/40 shadow-xs">2</div>;
            } else if (position === 3) {
              rankElement = <div className="w-8 h-8 rounded-full bg-zinc-150/40 dark:bg-white/5 border border-zinc-300 dark:border-white/10 flex items-center justify-center text-[10px] font-bold text-zinc-500 dark:text-[#C5A059] shadow-xs">3</div>;
            } else {
              rankElement = <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-[#09090B] border border-zinc-200 dark:border-white/5 flex items-center justify-center text-[10px] font-bold text-zinc-400 dark:text-white/30">{position}</div>;
            }

            // Tendency indicator
            let tendencyIcon;
            if (player.tendency === 'up') {
              tendencyIcon = <ArrowUp className="w-3 h-3 text-emerald-500" />;
            } else if (player.tendency === 'down') {
              tendencyIcon = <ArrowDown className="w-3 h-3 text-rose-500" />;
            } else {
              tendencyIcon = <Minus className="w-3 h-3 text-zinc-400" />;
            }

            return (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className={`flex items-center justify-between px-4 py-3.5 ${rowStyle} transition-colors duration-150`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex-shrink-0">
                    {rankElement}
                  </div>
                  <div className="text-xl select-none leading-none w-8 h-8 rounded-lg bg-zinc-100 dark:bg-white/5 flex items-center justify-center border border-zinc-200/50 dark:border-white/10">
                    {player.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm tracking-tight truncate ${isUser ? 'font-serif font-bold text-[#C5A059]' : 'font-light text-zinc-805 dark:text-[#EDEDED]'}`}>
                      {player.username} {isUser && <span className="text-[8px] tracking-widest font-mono px-1.5 py-0.5 rounded-full bg-amber-500/10 dark:bg-brand-gold/15 text-[#C5A059] font-bold ml-1">VOCÊ</span>}
                    </p>
                    <span className="text-[9px] text-zinc-400 dark:text-white/30 font-mono tracking-wider">
                      {isUser ? `${userProfile.quizzesCompleted} Quizzes Jogados` : 'Participante Ativo'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-right">
                  <div className="flex flex-col text-right">
                    <span className={`text-xs font-bold font-mono tracking-wider ${isUser ? 'text-brand-gold font-bold text-sm' : 'text-zinc-500 dark:text-white/50'}`}>
                      {player.points} <span className="text-[10px] font-normal text-zinc-400/80 dark:text-white/30">pts</span>
                    </span>
                  </div>
                  <div className="p-1 rounded bg-zinc-100 dark:bg-white/5 border border-zinc-200/40 dark:border-white/5">
                    {tendencyIcon}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Footer Info & Reset Option */}
      <div className="flex justify-between items-center text-[10px] text-zinc-450 dark:text-white/30 font-mono px-1 pt-1 border-t border-dashed border-zinc-200 dark:border-white/5">
        <span className="flex items-center gap-1.5">
          <Info className="w-3 h-3 text-[#C5A059]" />
          Reinicia aos Domingos.
        </span>
        <button
          onClick={() => {
            if (confirm('Tem certeza de que deseja zerar a pontuação de todos os competidores e reiniciar o ranking semanal? Todo o seu progresso local será perdido.')) {
              onReset();
            }
          }}
          className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-500 dark:text-rose-450 hover:underline transition-all cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          Zerar Ranking
        </button>
      </div>
    </div>
  );
}
