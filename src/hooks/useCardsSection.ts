import { useState } from "react";

export type Position = "left" | "center" | "right";

export interface CardState {
  id: string;
  position: Position;
  src: string;
}

type PositionStyle = {
  top: string;
  left: string;
  zIndex: number;
  scale: number;
};

export type PositionStyleMap = {
  [key in Position]: PositionStyle;
};

export function useCardsSection(initialCards: CardState[]) {
  const [cards, setCards] = useState<CardState[]>(initialCards);

  function rotateCards(selectedId: string) {
    const selectedIndex = cards.findIndex((c) => c.id === selectedId);
    const newCards = cards.map((_, i) => {
      const offset = (i - selectedIndex + 3) % 3;
      const position: Position =
        offset === 0 ? "center" : offset === 1 ? "right" : "left";
      return { id: cards[i].id, position, src: cards[i].src };
    });

    setCards(newCards);
  }

  return { cards, setCards, rotateCards };
}
