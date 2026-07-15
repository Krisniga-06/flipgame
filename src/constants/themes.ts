export interface CardThemeItem {
  value: string;
  colorClass: string;       // Tailwind text color, e.g. 'text-pastel-pink'
  shadowClass: string;      // Custom neon shadow class, e.g. 'shadow-neon-pink'
  bgColorClass: string;     // Transparent bg hover color, e.g. 'bg-pastel-pink/15'
  borderColorClass: string; // Border color, e.g. 'border-pastel-pink/40'
}

export type ThemeType = 'animals' | 'fruits' | 'space' | 'sports';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  icon: string;
  items: CardThemeItem[];
}

export const THEMES: Record<ThemeType, ThemeConfig> = {
  animals: {
    id: 'animals',
    name: 'Animals',
    icon: '🦁',
    items: [
      { value: '🐶', colorClass: 'text-pastel-pink', shadowClass: 'shadow-neon-pink', bgColorClass: 'bg-pastel-pink/15', borderColorClass: 'border-pastel-pink/40' },
      { value: '🐱', colorClass: 'text-pastel-orange', shadowClass: 'shadow-neon-orange', bgColorClass: 'bg-pastel-orange/15', borderColorClass: 'border-pastel-orange/40' },
      { value: '🦊', colorClass: 'text-pastel-yellow', shadowClass: 'shadow-neon-yellow', bgColorClass: 'bg-pastel-yellow/15', borderColorClass: 'border-pastel-yellow/40' },
      { value: '🐻', colorClass: 'text-pastel-green', shadowClass: 'shadow-neon-green', bgColorClass: 'bg-pastel-green/15', borderColorClass: 'border-pastel-green/40' },
      { value: '🐼', colorClass: 'text-pastel-blue', shadowClass: 'shadow-neon-blue', bgColorClass: 'bg-pastel-blue/15', borderColorClass: 'border-pastel-blue/40' },
      { value: '🦁', colorClass: 'text-pastel-purple', shadowClass: 'shadow-neon-purple', bgColorClass: 'bg-pastel-purple/15', borderColorClass: 'border-pastel-purple/40' },
      { value: '🐯', colorClass: 'text-pastel-rose', shadowClass: 'shadow-neon-rose', bgColorClass: 'bg-pastel-rose/15', borderColorClass: 'border-pastel-rose/40' },
      { value: '🐨', colorClass: 'text-pastel-teal', shadowClass: 'shadow-neon-teal', bgColorClass: 'bg-pastel-teal/15', borderColorClass: 'border-pastel-teal/40' },
    ]
  },
  fruits: {
    id: 'fruits',
    name: 'Fruits',
    icon: '🍓',
    items: [
      { value: '🍓', colorClass: 'text-pastel-pink', shadowClass: 'shadow-neon-pink', bgColorClass: 'bg-pastel-pink/15', borderColorClass: 'border-pastel-pink/40' },
      { value: '🍊', colorClass: 'text-pastel-orange', shadowClass: 'shadow-neon-orange', bgColorClass: 'bg-pastel-orange/15', borderColorClass: 'border-pastel-orange/40' },
      { value: '🍋', colorClass: 'text-pastel-yellow', shadowClass: 'shadow-neon-yellow', bgColorClass: 'bg-pastel-yellow/15', borderColorClass: 'border-pastel-yellow/40' },
      { value: '🍏', colorClass: 'text-pastel-green', shadowClass: 'shadow-neon-green', bgColorClass: 'bg-pastel-green/15', borderColorClass: 'border-pastel-green/40' },
      { value: '🫐', colorClass: 'text-pastel-blue', shadowClass: 'shadow-neon-blue', bgColorClass: 'bg-pastel-blue/15', borderColorClass: 'border-pastel-blue/40' },
      { value: '🍇', colorClass: 'text-pastel-purple', shadowClass: 'shadow-neon-purple', bgColorClass: 'bg-pastel-purple/15', borderColorClass: 'border-pastel-purple/40' },
      { value: '🍑', colorClass: 'text-pastel-rose', shadowClass: 'shadow-neon-rose', bgColorClass: 'bg-pastel-rose/15', borderColorClass: 'border-pastel-rose/40' },
      { value: '🍉', colorClass: 'text-pastel-teal', shadowClass: 'shadow-neon-teal', bgColorClass: 'bg-pastel-teal/15', borderColorClass: 'border-pastel-teal/40' },
    ]
  },
  space: {
    id: 'space',
    name: 'Space',
    icon: '🚀',
    items: [
      { value: '🚀', colorClass: 'text-pastel-pink', shadowClass: 'shadow-neon-pink', bgColorClass: 'bg-pastel-pink/15', borderColorClass: 'border-pastel-pink/40' },
      { value: '🪐', colorClass: 'text-pastel-orange', shadowClass: 'shadow-neon-orange', bgColorClass: 'bg-pastel-orange/15', borderColorClass: 'border-pastel-orange/40' },
      { value: '🌙', colorClass: 'text-pastel-yellow', shadowClass: 'shadow-neon-yellow', bgColorClass: 'bg-pastel-yellow/15', borderColorClass: 'border-pastel-yellow/40' },
      { value: '🛸', colorClass: 'text-pastel-green', shadowClass: 'shadow-neon-green', bgColorClass: 'bg-pastel-green/15', borderColorClass: 'border-pastel-green/40' },
      { value: '🌌', colorClass: 'text-pastel-blue', shadowClass: 'shadow-neon-blue', bgColorClass: 'bg-pastel-blue/15', borderColorClass: 'border-pastel-blue/40' },
      { value: '☄️', colorClass: 'text-pastel-purple', shadowClass: 'shadow-neon-purple', bgColorClass: 'bg-pastel-purple/15', borderColorClass: 'border-pastel-purple/40' },
      { value: '🌟', colorClass: 'text-pastel-rose', shadowClass: 'shadow-neon-rose', bgColorClass: 'bg-pastel-rose/15', borderColorClass: 'border-pastel-rose/40' },
      { value: '👾', colorClass: 'text-pastel-teal', shadowClass: 'shadow-neon-teal', bgColorClass: 'bg-pastel-teal/15', borderColorClass: 'border-pastel-teal/40' },
    ]
  },
  sports: {
    id: 'sports',
    name: 'Sports',
    icon: '⚽',
    items: [
      { value: '⚽', colorClass: 'text-pastel-pink', shadowClass: 'shadow-neon-pink', bgColorClass: 'bg-pastel-pink/15', borderColorClass: 'border-pastel-pink/40' },
      { value: '🏀', colorClass: 'text-pastel-orange', shadowClass: 'shadow-neon-orange', bgColorClass: 'bg-pastel-orange/15', borderColorClass: 'border-pastel-orange/40' },
      { value: '🏈', colorClass: 'text-pastel-yellow', shadowClass: 'shadow-neon-yellow', bgColorClass: 'bg-pastel-yellow/15', borderColorClass: 'border-pastel-yellow/40' },
      { value: '🎾', colorClass: 'text-pastel-green', shadowClass: 'shadow-neon-green', bgColorClass: 'bg-pastel-green/15', borderColorClass: 'border-pastel-green/40' },
      { value: '⚾', colorClass: 'text-pastel-blue', shadowClass: 'shadow-neon-blue', bgColorClass: 'bg-pastel-blue/15', borderColorClass: 'border-pastel-blue/40' },
      { value: '🏐', colorClass: 'text-pastel-purple', shadowClass: 'shadow-neon-purple', bgColorClass: 'bg-pastel-purple/15', borderColorClass: 'border-pastel-purple/40' },
      { value: '🏓', colorClass: 'text-pastel-rose', shadowClass: 'shadow-neon-rose', bgColorClass: 'bg-pastel-rose/15', borderColorClass: 'border-pastel-rose/40' },
      { value: '🛹', colorClass: 'text-pastel-teal', shadowClass: 'shadow-neon-teal', bgColorClass: 'bg-pastel-teal/15', borderColorClass: 'border-pastel-teal/40' },
    ]
  }
};
