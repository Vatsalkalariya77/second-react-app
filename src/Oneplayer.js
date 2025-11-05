import React, { useState } from "react";
import "./Games.css";

function OnePlayer() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);
  const [winningPattern, setWinningPattern] = useState([]); 

  
  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);

    const win = checkWinner(newBoard); 

   
    if (!win) {
      setTimeout(() => {
        computerMove(newBoard);
      }, 500);
    }
  };

  
  const computerMove = (currentBoard) => {
    const emptyIndexes = currentBoard
      .map((val, idx) => (val === null ? idx : null))
      .filter((val) => val !== null);

    if (emptyIndexes.length === 0) return;

    const randomIndex =
      emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];

    const newBoard = [...currentBoard];
    newBoard[randomIndex] = "O";
    setBoard(newBoard);

    checkWinner(newBoard);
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
        return b[a]; 
      }
    }

    if (b.every((cell) => cell !== null)) {
      setWinner("Draw");
      return "Draw";
    }

    return null; 
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinningPattern([]);
  };

  return (
    <div className="container">
      <h2>Single Player Tic Tac Toe</h2>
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
      <button onClick={resetGame}>Reset</button>
    </div>
  );
}

export default OnePlayer;



