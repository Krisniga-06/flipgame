import React from 'react';
import { CardState } from '../hooks/useGameState';
import { Card } from './Card';

interface BoardProps {
  cards: CardState[];
  onCardClick: (id: number) => void;
}

export const Board: React.FC<BoardProps> = ({ cards, onCardClick }) => {
  return (
    <div className="w-full max-w-md sm:max-w-lg mx-auto p-3 sm:p-4 rounded-3xl glass-panel animate-grid-glow">
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => onCardClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
};
