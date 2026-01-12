import React from "react";

export default function Win({moves}) {
  return (
    <div className="win-message">
      <h2>Congrats!</h2>
      <p>You completed the game in {moves} moves.</p>
    </div>
  );
}
