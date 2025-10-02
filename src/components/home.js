// src/components/Home.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [difficulty, setDifficulty] = useState("medium");
  const [numProblems, setNumProblems] = useState(10);
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    // Pass quiz settings to the quiz page
    navigate("/quiz", { 
      state: { 
        difficulty: difficulty, 
        numProblems: numProblems 
      } 
    });
  };

  return (
    <div className="fade-in" style={{ 
      textAlign: "center", 
      marginTop: "60px",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      color: "white"
    }}>
      <div className="container" style={{
        background: "rgba(255,255,255,0.1)",
        borderRadius: "20px",
        padding: "40px",
        margin: "0 auto",
        maxWidth: "600px",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.2)"
      }}>
        <h1 style={{ fontSize: "3em", marginBottom: "20px" }}>🧮 Advanced Math Quiz Generator</h1>
        <p style={{ fontSize: "1.2em", marginBottom: "30px", opacity: 0.9 }}>
          Master advanced mathematics with equations, coordinate geometry, matrices, and calculus!
        </p>
        
        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ marginBottom: "15px" }}>Choose Difficulty:</h3>
          <div style={{ marginBottom: "20px" }}>
            {["easy", "medium", "hard"].map((level) => (
              <label key={level} style={{ margin: "0 10px", cursor: "pointer" }}>
                <input
                  type="radio"
                  name="difficulty"
                  value={level}
                  checked={difficulty === level}
                  onChange={(e) => setDifficulty(e.target.value)}
                  style={{ marginRight: "5px" }}
                />
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </label>
            ))}
          </div>
          
          <h3 style={{ marginBottom: "15px" }}>Number of Problems:</h3>
          <select
            value={numProblems}
            onChange={(e) => setNumProblems(parseInt(e.target.value))}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              background: "white",
              color: "#333"
            }}
          >
            <option value={5}>5 Problems</option>
            <option value={10}>10 Problems</option>
            <option value={15}>15 Problems</option>
            <option value={20}>20 Problems</option>
          </select>
        </div>

        <button
          onClick={handleStartQuiz}
          style={{
            padding: "15px 30px",
            fontSize: "18px",
            background: "linear-gradient(45deg, #FF6B6B, #4ECDC4)",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            transition: "transform 0.2s"
          }}
          onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
          onMouseOut={(e) => e.target.style.transform = "scale(1)"}
        >
          🚀 Start Quiz
        </button>

        <div style={{ marginTop: "30px", fontSize: "0.9em", opacity: 0.8 }}>
          <p>✨ Advanced Topics: Linear & Quadratic Equations, Coordinate Geometry, Matrix Operations</p>
          <p>📊 Calculus, Trigonometry, System of Equations, Polynomials & Inequalities</p>
          <p>📈 Real-time Progress Tracking & Performance Analytics</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
