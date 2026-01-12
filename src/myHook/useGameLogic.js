import React, { useEffect, useState } from "react";
export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [move, setMove] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  //shuffle function
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  //Game begins with this function
  const initializeGame = () => {
    //shuffle content using the function made above
    const shuffled = shuffleArray(cardValues);
    const finalCards = shuffled.map((value, index) => {
      return {
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      };
    });
    setCards(finalCards);
    setScore(0);
    setMove(0);
    setFlippedCards([]);
    setMatchedCards([]);
  };
  useEffect(() => {
    initializeGame();
  }, []);

  //Handle click on each box
  const handleCardClick = (card) => {
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    )
      return;
    //update state of flipped card
    const newCards = cards.map((c) => {
      if (c.id === card.id) return { ...c, isFlipped: true };
      else return c;
    });
    setCards(newCards);
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);
    //check for the match if two cards are flipped
    if (flippedCards.length == 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];
      if (firstCard.value === card.value) {
        setTimeout(() => {
          setScore((prev) => prev + 1);
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          // setScore((prev) => prev + 1);
          setCards((prev) =>
            prev.map((c) => {
              return c.id === card.id || c.id === firstCard.id
                ? { ...c, isMatched: true }
                : c;
            })
          );

          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        setTimeout(() => {
          const flipBackCard = newCards.map((c) => {
            if (newFlippedCards.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(flipBackCard);
          setFlippedCards([]);
        }, 1000);
      }
      setMove((prev) => prev + 1);
      setIsLocked(false);
    }
  };
  const isGameComplete = matchedCards.length === cardValues.length;
  return {
    cards,
    score,
    move,
    isGameComplete,
    initializeGame,
    handleCardClick,
  };
};
