import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, LogIn, UserPlus, X, HelpCircle, Chrome, LogOut } from 'lucide-react';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { auth } from '../firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  if (!isOpen) return null;

  // Google login handler
  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    setInfo('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onClose();
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/popup-blocked') {
        setError('O pop-up de login foi bloqueado pelo navegador. Abra os pop-ups ou tente usar e-mail/senha.');
      } else {
        setError('Erro ao entrar com Google. Selecione E-mail/Senha como alternativa.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Email and password handlers
  const handleEmailAction = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    if (cleanPassword.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    setLoading(true);
    setError('');
    setInfo('');

    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
        setInfo('Conta criada com sucesso e progresso sincronizado!');
        setTimeout(() => onClose(), 1500);
      } else {
        await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
        onClose();
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Este endereço de e-mail já está em uso.');
      } else if (err.code === 'auth/invalid-credential') {
        setError('E-mail ou senha incorretos.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('O login por e-mail/senha não está ativado de imediato no console. Ative ou use o Google Auth.');
      } else {
        setError('Erro ao autenticar: ' + (err.message || 'Desconhecido'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-white/5 rounded-3xl shadow-2xl p-6 overflow-hidden text-zinc-800 dark:text-[#EDEDED]"
        >
          {/* Decorative halo indicators */}
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#C5A059]/5 blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Branding/Header */}
          <div className="text-center mt-2 mb-6">
            <span className="text-[10px] tracking-[0.3em] text-[#C5A059] font-bold uppercase block mb-1">
              Theologia Quiz
            </span>
            <h2 className="text-2xl font-serif font-black text-zinc-950 dark:text-white leading-tight">
              {mode === 'signin' ? 'Entrar na Academia' : 'Criar Conta de Fé'}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-white/40 mt-1">
              Sincronize seus pontos, níveis concluídos e progressão de fé na nuvem.
            </p>
          </div>

          <div className="space-y-4">
            {/* 1. Google Single Sign-On Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 hover:bg-zinc-100 dark:bg-white/5 dark:hover:bg-white/10 hover:border-[#C5A059]/30 text-zinc-700 dark:text-[#EDEDED] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-2xs hover:scale-101 active:scale-99 transition-all cursor-pointer disabled:opacity-50"
            >
              <Chrome className="w-4 h-4 text-[#C5A059]" />
              {loading ? 'Processando...' : 'Sincronizar com Google'}
            </button>

            {/* Separator line */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-zinc-200 dark:border-white/5"></div>
              <span className="flex-shrink mx-3 text-[9px] font-mono font-bold tracking-widest text-zinc-400 dark:text-white/20 uppercase">
                OU USE E-MAIL
              </span>
              <div className="flex-grow border-t border-zinc-200 dark:border-white/5"></div>
            </div>

            {/* 2. Interactive Sign in Form (Email / Password) */}
            <form onSubmit={handleEmailAction} className="space-y-4">
              {/* Email field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold tracking-widest text-[#C5A059] uppercase">
                  E-mail do Discípulo
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="exemplo@gmail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 dark:border-white/10 dark:bg-[#09090B] text-sm focus:ring-1 focus:ring-[#C5A059]/40 focus:border-[#C5A059] outline-hidden transition-all placeholder-zinc-400 dark:placeholder-zinc-650 text-zinc-800 dark:text-white"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-1.55">
                <label className="block text-[10px] font-mono font-bold tracking-widest text-[#C5A059] uppercase">
                  Senha de Acesso
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="Mínimo 6 caracteres"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50/50 dark:border-white/10 dark:bg-[#09090B] text-sm focus:ring-1 focus:ring-[#C5A059]/40 focus:border-[#C5A059] outline-hidden transition-all placeholder-zinc-400 dark:placeholder-zinc-650 text-zinc-800 dark:text-white"
                  />
                </div>
              </div>

              {/* Status responses */}
              {error && (
                <p className="text-xs text-rose-500 font-medium tracking-wide flex items-start gap-1 p-2.5 bg-rose-500/5 border border-rose-500/10 rounded-xl leading-relaxed">
                  <span>⚠️</span>
                  <span>{error}</span>
                </p>
              )}
              {info && (
                <p className="text-xs text-emerald-500 font-medium tracking-wide flex items-start gap-1 p-2.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl leading-relaxed">
                  <span>✨</span>
                  <span>{info}</span>
                </p>
              )}

              {/* Form submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#C5A059] hover:bg-[#b08e4d] text-brand-dark hover:scale-101 active:scale-99 transition-all cursor-pointer font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
              >
                {mode === 'signin' ? (
                  <>
                    <LogIn className="w-4 h-4" />
                    {loading ? 'Acessando...' : 'Iniciar Sessão'}
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    {loading ? 'Registrando...' : 'Registrar Nova Conta'}
                  </>
                )}
              </button>
            </form>

            {/* Auth mode toggle */}
            <div className="text-center pt-2">
              <button
                onClick={() => {
                  setMode(mode === 'signin' ? 'signup' : 'signin');
                  setError('');
                  setInfo('');
                }}
                className="text-xs text-[#C5A059] hover:underline font-semibold cursor-pointer"
              >
                {mode === 'signin' 
                  ? 'Não tem conta? Crie uma aqui' 
                  : 'Já possui cadastro? Faça o login'
                }
              </button>
            </div>

            {/* Helpful guidance notes */}
            <div className="p-3 bg-zinc-50 dark:bg-white/[0.02]/35 border border-zinc-150 dark:border-white/5 rounded-xl flex gap-2 items-start text-[10px] text-zinc-400 dark:text-white/30 italic leading-relaxed">
              <HelpCircle className="w-4 h-4 flex-shrink-0 text-[#C5A059]" />
              <p>
                Seu progresso offline atual será automaticamente migrado e salvo na nuvem assim que você conectar sua conta!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
