
import Header from "./components/Header";
import Card from "./components/Card";
import "./App.css";
import Win from "./components/Win";
import { useGameLogic } from "./myHook/useGameLogic";
const cardValues = [
  "🍇",
  "🍉",
  "🍌",
  "🥭",
  "🍎",
  "🍑",
  "🍒",
  "🍓",
  "🍇",
  "🍉",
  "🍌",
  "🥭",
  "🍎",
  "🍑",
  "🍒",
  "🍓",
];
export default function App() {
  const {
    cards,
    score,
    move,
    isGameComplete,
    initializeGame,
    handleCardClick,
  } = useGameLogic(cardValues);
  return (
    <>
      <div className="app">
        <Header score={score} moves={move} reset={initializeGame} />
        <div className="card-cont">
          <div className="cards-grid">
            {cards.map((card) => {
              return (
                <Card
                  key={card.id}
                  card={card}
                  handleCardClick={handleCardClick}
                />
              );
            })}
          </div>
        </div>
      </div>
      {isGameComplete && (
        <div className="winner">
          {" "}
          <Win moves={move} />
        </div>
      )}
    </>
  );
}
