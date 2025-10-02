// src/components/Quiz.js
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Quiz() {
  const [problems, setProblems] = useState([]);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes per problem
  const [quizStartTime, setQuizStartTime] = useState(Date.now());
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showResults, setShowResults] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { difficulty = "medium", numProblems = 10 } = location.state || {};

  useEffect(() => {
    fetchProblems();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleNextProblem();
    }
  }, [timeLeft, showResults]);

  const fetchProblems = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `http://localhost:5003/problems?difficulty=${difficulty}&count=${numProblems}`
      );
      const data = await response.json();
      setProblems(data);
      setAnswers(new Array(data.length).fill(""));
      setQuizStartTime(Date.now());
      setIsLoading(false);
    } catch (err) {
      console.error("Failed to fetch problems:", err);
      alert("Could not fetch problems from backend. Is the server running?");
      setIsLoading(false);
    }
  };

  const handleAnswerSubmit = async () => {
    if (!userAnswer.trim()) {
      setFeedback("Please enter an answer!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5003/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem: problems[currentProblemIndex],
          userAnswer: userAnswer.trim()
        }),
      });
      
      const result = await response.json();
      const newAnswers = [...answers];
      newAnswers[currentProblemIndex] = {
        userAnswer: userAnswer.trim(),
        isCorrect: result.correct,
        expectedAnswer: result.expectedAnswer
      };
      setAnswers(newAnswers);

      setFeedback(result.correct ? "✅ Correct!" : `❌ Incorrect. Answer: ${result.expectedAnswer}`);
      
      setTimeout(() => {
        handleNextProblem();
      }, 2000);
    } catch (err) {
      console.error("Error checking answer:", err);
      setFeedback("Error checking answer. Please try again.");
    }
  };

  const handleNextProblem = () => {
    if (currentProblemIndex < problems.length - 1) {
      setCurrentProblemIndex(currentProblemIndex + 1);
      setUserAnswer("");
      setFeedback("");
      setTimeLeft(300); // Reset timer
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setShowResults(true);
    try {
      const response = await fetch("http://localhost:5003/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          userAnswers: answers.map(a => a?.userAnswer || ""),
          problems: problems
        }),
      });
      
      const result = await response.json();
      const totalTime = Math.round((Date.now() - quizStartTime) / 1000);
      
      navigate("/result", { 
        state: { 
          result: { ...result, totalTime, difficulty, numProblems },
          problems: problems,
          answers: answers
        } 
      });
    } catch (err) {
      console.error("Error submitting quiz:", err);
      alert("Error submitting quiz.");
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div style={{ 
        textAlign: "center", 
        marginTop: "100px",
        fontSize: "1.5em",
        color: "#666"
      }}>
        <div style={{ 
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #3498db",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          animation: "spin 2s linear infinite",
          margin: "0 auto 20px"
        }}></div>
        Loading problems...
      </div>
    );
  }

  if (showResults) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>🎉 Quiz Complete!</h2>
        <p>Calculating your results...</p>
      </div>
    );
  }

  const currentProblem = problems[currentProblemIndex];
  const progress = ((currentProblemIndex + 1) / problems.length) * 100;

  return (
    <div className="fade-in" style={{ 
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <div className="container quiz-mobile" style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: "20px",
        padding: "30px",
        margin: "0 auto",
        maxWidth: "800px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)"
      }}>
        {/* Header */}
        <div className="nav-mobile" style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "30px",
          paddingBottom: "20px",
          borderBottom: "2px solid #eee"
        }}>
          <div>
            <h2 style={{ margin: "0", color: "#333" }}>
              Question {currentProblemIndex + 1} of {problems.length}
            </h2>
            <p style={{ margin: "5px 0 0 0", color: "#666" }}>
              Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </p>
          </div>
          <div style={{ 
            background: timeLeft < 60 ? "#ff6b6b" : "#4ecdc4",
            color: "white",
            padding: "10px 15px",
            borderRadius: "10px",
            fontSize: "1.2em",
            fontWeight: "bold"
          }}>
            ⏱️ {formatTime(timeLeft)}
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ 
          background: "#f0f0f0", 
          borderRadius: "10px", 
          height: "10px", 
          marginBottom: "30px",
          overflow: "hidden"
        }}>
          <div style={{
            background: "linear-gradient(45deg, #4ecdc4, #44a08d)",
            height: "100%",
            width: `${progress}%`,
            transition: "width 0.3s ease"
          }}></div>
        </div>

        {/* Problem Display */}
        <div className="quiz-problem-mobile" style={{ 
          textAlign: "center", 
          marginBottom: "30px",
          padding: "30px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: "15px",
          color: "white"
        }}>
          <h1 style={{ 
            fontSize: "2.5em", 
            margin: "0 0 20px 0",
            textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
          }}>
            {currentProblem.question}
          </h1>
          <p style={{ 
            fontSize: "1.1em", 
            opacity: 0.9,
            margin: "0"
          }}>
            Type: {currentProblem.type}
          </p>
        </div>

        {/* Answer Input */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Enter your answer..."
            className="quiz-input-mobile"
            style={{
              padding: "15px 20px",
              fontSize: "1.2em",
              border: "2px solid #ddd",
              borderRadius: "10px",
              width: "300px",
              textAlign: "center",
              outline: "none",
              transition: "border-color 0.3s"
            }}
            onFocus={(e) => e.target.style.borderColor = "#4ecdc4"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"}
            onKeyPress={(e) => e.key === 'Enter' && handleAnswerSubmit()}
          />
        </div>

        {/* Feedback */}
        {feedback && (
          <div style={{ 
            textAlign: "center", 
            marginBottom: "20px",
            fontSize: "1.1em",
            fontWeight: "bold"
          }}>
            {feedback}
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ textAlign: "center" }}>
          <button
            onClick={handleAnswerSubmit}
            disabled={!userAnswer.trim()}
            style={{
              padding: "15px 30px",
              fontSize: "1.1em",
              background: userAnswer.trim() ? "linear-gradient(45deg, #4ecdc4, #44a08d)" : "#ccc",
              color: "white",
              border: "none",
              borderRadius: "25px",
              cursor: userAnswer.trim() ? "pointer" : "not-allowed",
              fontWeight: "bold",
              marginRight: "10px",
              transition: "transform 0.2s"
            }}
            onMouseOver={(e) => userAnswer.trim() && (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => userAnswer.trim() && (e.target.style.transform = "scale(1)")}
          >
            Submit Answer
          </button>
          
          <button
            onClick={handleNextProblem}
            style={{
              padding: "15px 30px",
              fontSize: "1.1em",
              background: "linear-gradient(45deg, #ff6b6b, #ee5a52)",
              color: "white",
              border: "none",
              borderRadius: "25px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "transform 0.2s"
            }}
            onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.target.style.transform = "scale(1)"}
          >
            Skip Question
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Quiz;
