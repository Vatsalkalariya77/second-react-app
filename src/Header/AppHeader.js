import React from "react";
import { Link } from "react-router-dom";

function AppHeader() {
  const headerStyle = {
    display: "flex",
    alignItems: "center",
    padding: "0 40px",
    backgroundColor: "#000000",
    color: "white",
    fontFamily: "Arial, sans-serif",
    height: "70px",
    width: "100%",
    boxSizing: "border-box",
    gap: "30px", 
    

  };

  const logoStyle = {
    fontWeight: "bold",
    fontSize: "24px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  };

  return (
    <div style={headerStyle}>
     
      <div style={logoStyle}>Vatsal App</div>

      
      <Link to="/games" style={linkStyle}>Games</Link>
      <Link to="/users" style={linkStyle}>Users</Link>
      <Link to="/posts" style={linkStyle}>Posts</Link>
      <Link to="/comments" style={linkStyle}>Comments</Link>
      <Link to="/todo" style={linkStyle}>Todo</Link>
    </div>
  );
}

export default AppHeader;







