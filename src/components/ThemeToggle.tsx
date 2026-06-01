import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      id="theme_toggle_btn"
      onClick={onToggle}
      className="p-2.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-700 dark:text-[#EDEDED] hover:text-amber-500 dark:hover:text-brand-gold hover:border-amber-500/30 dark:hover:border-brand-gold/50 transition-all duration-200 shadow-xs hover:scale-105 active:scale-95 flex items-center justify-center"
      aria-label="Alternar tema"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 transition-transform duration-300" />
      ) : (
        <Sun className="w-5 h-5 transition-transform duration-300 text-brand-gold" />
      )}
    </button>
  );
}
