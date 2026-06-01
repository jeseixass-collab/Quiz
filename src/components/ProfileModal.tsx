import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Check, X } from 'lucide-react';
import { UserProfile } from '../types';
import { AVATAR_OPTIONS } from '../utils';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
}

export function ProfileModal({ isOpen, onClose, currentProfile, onSave }: ProfileModalProps) {
  const [username, setUsername] = useState(currentProfile.username);
  const [selectedAvatar, setSelectedAvatar] = useState(currentProfile.avatar);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = username.trim();
    
    if (!cleanName) {
      setError('O apelido não pode ficar vazio.');
      return;
    }
    if (cleanName.length < 3) {
      setError('O apelido deve ter pelo menos 3 caracteres.');
      return;
    }
    if (cleanName.length > 15) {
      setError('O apelido deve ter no máximo 15 caracteres.');
      return;
    }
    if (!/^[a-zA-Z0-9_\u00C0-\u00FF ]+$/.test(cleanName)) {
      setError('O apelido não deve conter caracteres especiais.');
      return;
    }

    onSave({
      ...currentProfile,
      username: cleanName,
      avatar: selectedAvatar,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-white dark:bg-[#09090B] border border-zinc-250 dark:border-white/5 rounded-3xl shadow-2xl p-6 overflow-hidden text-zinc-800 dark:text-[#EDEDED]"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-amber-500/10 dark:bg-brand-gold/10 text-[#C5A059] dark:text-brand-gold">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-serif font-black text-zinc-950 dark:text-white">Editar Perfil</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-650 dark:hover:text-zinc-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar Preview */}
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="text-6xl p-5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 rounded-full w-24 h-24 flex items-center justify-center shadow-inner select-none animate-pulse-slow">
                {selectedAvatar}
              </div>
              <span className="text-[10px] text-zinc-400 dark:text-white/30 font-mono tracking-widest uppercase">SEU AVATAR ATUAL</span>
            </div>

            {/* Avatar Selector */}
            <div>
              <label className="block text-[10px] font-mono font-bold tracking-widest text-[#C5A059] mb-2.5 uppercase">
                Escolha um Avatar Bíblico
              </label>
              <div className="grid grid-cols-7 gap-2">
                {AVATAR_OPTIONS.map((avatar) => (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`text-2xl p-2 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center ${
                      selectedAvatar === avatar
                        ? 'bg-amber-500/10 dark:bg-brand-gold/15 ring-2 ring-[#C5A059]/40 shadow-xs scale-105'
                        : 'bg-zinc-50 dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 border border-transparent dark:border-white/5'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            {/* Username Input */}
            <div className="space-y-2">
              <label htmlFor="username-input" className="block text-[10px] font-mono font-bold tracking-widest text-[#C5A059] uppercase">
                Apelido de Jogador
              </label>
              <input
                id="username-input"
                type="text"
                autoComplete="off"
                placeholder="Ex: Pedro_Pescador"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/50 dark:border-white/10 dark:bg-[#09090B] text-base focus:ring-1 focus:ring-[#C5A059]/40 focus:border-[#C5A059] outline-hidden transition-all placeholder-zinc-400 dark:placeholder-zinc-650"
              />
              {error && (
                <p className="text-xs text-rose-500 font-medium tracking-wide flex items-center gap-1 mt-1">
                  ⚠️ {error}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-lg border border-zinc-200 dark:border-white/10 text-xs font-bold uppercase tracking-wider hover:bg-zinc-50 dark:hover:bg-white/5 text-zinc-600 dark:text-zinc-350 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-lg bg-brand-gold hover:bg-[#b08e4d] text-brand-dark text-xs font-bold uppercase tracking-wider shadow-xs hover:scale-[1.015] active:scale-[0.985] transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                Salvar
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
