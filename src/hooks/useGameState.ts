'use client';

import { useState, useEffect, useCallback } from 'react';
import { THEMES, ThemeType, CardThemeItem } from '../constants/themes';

export interface CardState {
  id: number;
  themeItem: CardThemeItem;
  isFlipped: boolean;
  isSolved: boolean;
  isMatchAnimating: boolean;
}

// Fisher-Yates Shuffle Algorithm
function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function useGameState() {
  const [activeTheme, setActiveTheme] = useState<ThemeType>('animals');
  const [cards, setCards] = useState<CardState[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isWon, setIsWon] = useState(false);

  // Initialize or Reset the game
  const resetGame = useCallback((theme: ThemeType = activeTheme) => {
    const themeItems = THEMES[theme].items;
    
    // Duplicate items to form 8 pairs (16 cards total)
    const combinedItems = [...themeItems, ...themeItems];
    const shuffledItems = shuffle(combinedItems);

    const initialCards: CardState[] = shuffledItems.map((item, index) => ({
      id: index,
      themeItem: item,
      isFlipped: false,
      isSolved: false,
      isMatchAnimating: false,
    }));

    setCards(initialCards);
    setFlippedIds([]);
    setMoves(0);
    setElapsedTime(0);
    setIsTimerRunning(false);
    setIsWon(false);
  }, [activeTheme]);

  // Start the game on hook mount
  useEffect(() => {
    resetGame();
  }, [resetGame]);

  // Timer Effect
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    
    if (isTimerRunning && !isWon) {
      intervalId = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isTimerRunning, isWon]);

  // Card Flip Action
  const flipCard = useCallback((id: number) => {
    // Edge Case 1: Ignore click if 2 cards are already flipped (matching in progress)
    if (flippedIds.length === 2) return;

    const targetCard = cards.find(c => c.id === id);
    if (!targetCard) return;

    // Edge Case 2: Ignore click if the card is already flipped or solved
    if (targetCard.isFlipped || targetCard.isSolved) return;

    // Start timer on first card flipped
    if (!isTimerRunning && !isWon) {
      setIsTimerRunning(true);
    }

    // Flip the target card
    const updatedCards = cards.map(c => 
      c.id === id ? { ...c, isFlipped: true } : c
    );
    setCards(updatedCards);

    const nextFlippedIds = [...flippedIds, id];
    setFlippedIds(nextFlippedIds);

    // If this is the second card flipped, run match verification
    if (nextFlippedIds.length === 2) {
      setMoves(prev => prev + 1);
      const [firstId, secondId] = nextFlippedIds;
      const firstCard = updatedCards.find(c => c.id === firstId)!;
      const secondCard = updatedCards.find(c => c.id === secondId)!;

      if (firstCard.themeItem.value === secondCard.themeItem.value) {
        // MATCH FOUND
        setCards(prevCards => prevCards.map(c => 
          (c.id === firstId || c.id === secondId)
            ? { ...c, isSolved: true, isMatchAnimating: true }
            : c
        ));

        // Clear pulse animation flag after animation finishes
        setTimeout(() => {
          setCards(prevCards => prevCards.map(c => 
            (c.id === firstId || c.id === secondId)
              ? { ...c, isMatchAnimating: false }
              : c
          ));
        }, 600);

        setFlippedIds([]);

        // Check if all cards are solved
        const isGameComplete = updatedCards.every(c => 
          (c.id === firstId || c.id === secondId) ? true : c.isSolved
        );

        if (isGameComplete) {
          setIsWon(true);
          setIsTimerRunning(false);
        }
      } else {
        // NO MATCH: Flip cards back after 1000ms delay
        setTimeout(() => {
          setCards(prevCards => prevCards.map(c => 
            (c.id === firstId || c.id === secondId)
              ? { ...c, isFlipped: false }
              : c
          ));
          setFlippedIds([]);
        }, 1000);
      }
    }
  }, [cards, flippedIds, isTimerRunning, isWon]);

  // Switch Themes and Restart
  const changeTheme = useCallback((theme: ThemeType) => {
    setActiveTheme(theme);
    resetGame(theme);
  }, [resetGame]);

  return {
    cards,
    moves,
    elapsedTime,
    isTimerRunning,
    isWon,
    activeTheme,
    flipCard,
    resetGame,
    changeTheme
  };
}
