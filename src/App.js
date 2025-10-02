// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/home";
import Quiz from "./components/quiz";
import Result from "./components/result";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <Router>
      {/* Custom animated cursor */}
      <CustomCursor />
      
      {/* Navigation */}
      <nav style={{ 
        padding: "15px 20px", 
        background: "linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9))",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 20px rgba(0,0,0,0.1)"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <Link 
            to="/" 
            style={{ 
              margin: "0 15px",
              color: "white",
              textDecoration: "none",
              fontSize: "1.2em",
              fontWeight: "bold",
              padding: "8px 16px",
              borderRadius: "20px",
              transition: "all 0.3s ease",
              background: "rgba(255,255,255,0.1)"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "rgba(255,255,255,0.2)";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "rgba(255,255,255,0.1)";
              e.target.style.transform = "scale(1)";
            }}
          >
            🏠 Home
          </Link>
          
          <div style={{ color: "white", fontSize: "1.1em", fontWeight: "bold" }}>
            🧮 Math Quiz Generator
          </div>
          
          <Link 
            to="/quiz" 
            style={{ 
              margin: "0 15px",
              color: "white",
              textDecoration: "none",
              fontSize: "1.2em",
              fontWeight: "bold",
              padding: "8px 16px",
              borderRadius: "20px",
              transition: "all 0.3s ease",
              background: "rgba(255,255,255,0.1)"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "rgba(255,255,255,0.2)";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "rgba(255,255,255,0.1)";
              e.target.style.transform = "scale(1)";
            }}
          >
            📝 Quiz
          </Link>
        </div>
      </nav>

      {/* Main content */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;
