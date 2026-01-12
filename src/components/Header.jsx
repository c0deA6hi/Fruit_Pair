import React from "react";
import "../css/Header.css";
export default function Header({ score, moves, reset }) {
  return (
    <div className="game-header">
      <h1>CARD MATCH</h1>
      <div className="stats">
        <div className="stat-item">
          <span className="stat-label">Score :</span>{" "}
          <span className="stat-value">{score}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Moves :</span>{" "}
          <span className="stat-value">{moves}</span>
        </div>
      </div>
      <div className="reset-btn" onClick={reset}>
        New game
      </div>
    </div>
  );
}
