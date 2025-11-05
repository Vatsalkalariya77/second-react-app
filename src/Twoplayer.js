import React, { useState } from "react";
import "./Games.css";

function TwoPlayer() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningPattern, setWinningPattern] = useState([]); 

  
  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);

    checkWinner(newBoard);

    setIsXTurn(!isXTurn);
  };

 
  const checkWinner = (b) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let line of lines) {
      const [a, bIdx, c] = line;
      if (b[a] && b[a] === b[bIdx] && b[a] === b[c]) {
        setWinner(b[a]);
        setWinningPattern(line);
        return;
      }
    }

    if (b.every((cell) => cell !== null)) {
      setWinner("Draw");
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsXTurn(true);
    setWinningPattern([]);
  };

  return (
    <div className="container">
      <h2>Two Player Tic Tac Toe</h2>
      <div className="board">
        {board.map((cell, idx) => (
          <div
            key={idx}
            className={`cell ${winningPattern.includes(idx) ? "win" : ""}`}
            onClick={() => handleClick(idx)}
          >
            {cell}
          </div>
        ))}
      </div>
      {winner && <h3>{winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`}</h3>}
      {!winner && <h4>Turn: {isXTurn ? "X" : "O"}</h4>}
      <button onClick={resetGame}>Reset</button>
    </div>
  );
}

export default TwoPlayer;





