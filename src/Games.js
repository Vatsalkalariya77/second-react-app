import React, { useState } from "react";
import OnePlayer from "./Oneplayer";
import TwoPlayer from "./Twoplayer";
import "./Games.css";

function Games() {
  const [showButtons, setShowButtons] = useState(false); 
  const [selectedGame, setSelectedGame] = useState("");

  const menuStyle = { display: "flex", gap: "20px", justifyContent: "center", marginTop: "20px" };
  const buttonStyle = { padding: "10px 20px", cursor: "pointer", fontWeight: "bold" };

  return (
    <div className="container">
      <h1>Tic-Tac-Toe</h1>

      
      {!showButtons && (
        <button
          style={{ ...buttonStyle, marginTop: "20px" }}
          onClick={() => setShowButtons(true)}
        >
          Show Game Options
        </button>
      )}

      {showButtons && (
        <div style={menuStyle}>
          <button
            style={buttonStyle}
            onClick={() => setSelectedGame("singleplayer")}
          >
            Single Player
          </button>
          <button
            style={buttonStyle}
            onClick={() => setSelectedGame("twoplayer")}
          >
            Two Player
          </button>
        </div>
      )}

      
      {selectedGame === "singleplayer" && <OnePlayer />}
      {selectedGame === "twoplayer" && <TwoPlayer />}
    </div>
  );
}

export default Games;





