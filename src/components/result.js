// src/components/Result.js
import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Result() {
  const location = useLocation();
  const result = location.state?.result;
  const problems = location.state?.problems;
  const answers = location.state?.answers;

  if (!result) {
    return (
      <div style={{ 
        textAlign: "center", 
        marginTop: "50px",
        fontFamily: "Arial, sans-serif"
      }}>
        <h2>No results — please take the quiz first.</h2>
        <Link to="/quiz">
          <button style={{
            padding: "10px 20px",
            background: "linear-gradient(45deg, #4ecdc4, #44a08d)",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer"
          }}>Go to Quiz</button>
        </Link>
      </div>
    );
  }

  // Chart data for performance visualization
  const pieData = {
    labels: ['Correct', 'Incorrect'],
    datasets: [
      {
        data: [result.correct, result.incorrect],
        backgroundColor: ['#4ecdc4', '#ff6b6b'],
        borderColor: ['#44a08d', '#ee5a52'],
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels: ['Correct', 'Incorrect'],
    datasets: [
      {
        label: 'Answers',
        data: [result.correct, result.incorrect],
        backgroundColor: ['#4ecdc4', '#ff6b6b'],
        borderColor: ['#44a08d', '#ee5a52'],
        borderWidth: 2,
      },
    ],
  };

  // Performance by problem type
  const typePerformance = problems?.reduce((acc, problem, index) => {
    const answer = answers[index];
    const key = problem.type;
    if (!acc[key]) {
      acc[key] = { correct: 0, total: 0 };
    }
    acc[key].total++;
    if (answer?.isCorrect) acc[key].correct++;
    return acc;
  }, {}) || {};

  const typeData = {
    labels: Object.keys(typePerformance).map(type => type.charAt(0).toUpperCase() + type.slice(1)),
    datasets: [
      {
        label: 'Correct',
        data: Object.values(typePerformance).map(data => data.correct),
        backgroundColor: '#4ecdc4',
      },
      {
        label: 'Incorrect',
        data: Object.values(typePerformance).map(data => data.total - data.correct),
        backgroundColor: '#ff6b6b',
      },
    ],
  };

  // Performance trend (correct answers over time)
  const trendData = {
    labels: answers?.map((_, index) => `Q${index + 1}`) || [],
    datasets: [
      {
        label: 'Cumulative Correct',
        data: answers?.map((_, index) => 
          answers.slice(0, index + 1).reduce((sum, ans) => sum + (ans?.isCorrect ? 1 : 0), 0)
        ) || [],
        borderColor: '#4ecdc4',
        backgroundColor: 'rgba(78, 205, 196, 0.1)',
        tension: 0.1,
        fill: true,
      },
    ],
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPerformanceMessage = (percentage) => {
    if (percentage >= 90) return "🎉 Outstanding! You're a math genius!";
    if (percentage >= 80) return "🌟 Excellent work! Great job!";
    if (percentage >= 70) return "👍 Good job! Keep practicing!";
    if (percentage >= 60) return "📚 Not bad! Room for improvement!";
    return "💪 Keep practicing! You'll get better!";
  };

  return (
    <div className="fade-in" style={{ 
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <div className="container" style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: "20px",
        padding: "30px",
        margin: "0 auto",
        maxWidth: "1200px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)"
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ 
            fontSize: "2.5em", 
            margin: "0 0 10px 0",
            background: "linear-gradient(45deg, #667eea, #764ba2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            🏆 Quiz Results
          </h1>
          <p style={{ 
            fontSize: "1.2em", 
            color: "#666",
            margin: "0 0 20px 0"
          }}>
            {getPerformanceMessage(result.percentage)}
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid-responsive" style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "20px",
          marginBottom: "40px"
        }}>
          <div style={{
            background: "linear-gradient(135deg, #4ecdc4, #44a08d)",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center"
          }}>
            <h3 style={{ margin: "0 0 10px 0" }}>📊 Score</h3>
            <div style={{ fontSize: "2em", fontWeight: "bold" }}>
              {result.percentage.toFixed(1)}%
            </div>
          </div>
          
          <div style={{
            background: "linear-gradient(135deg, #4ecdc4, #44a08d)",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center"
          }}>
            <h3 style={{ margin: "0 0 10px 0" }}>✅ Correct</h3>
            <div style={{ fontSize: "2em", fontWeight: "bold" }}>
              {result.correct}/{result.numProblems}
            </div>
          </div>
          
          <div style={{
            background: "linear-gradient(135deg, #ff6b6b, #ee5a52)",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center"
          }}>
            <h3 style={{ margin: "0 0 10px 0" }}>❌ Incorrect</h3>
            <div style={{ fontSize: "2em", fontWeight: "bold" }}>
              {result.incorrect}
            </div>
          </div>
          
          <div style={{
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center"
          }}>
            <h3 style={{ margin: "0 0 10px 0" }}>⏱️ Time</h3>
            <div style={{ fontSize: "2em", fontWeight: "bold" }}>
              {formatTime(result.totalTime)}
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid-responsive" style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", 
          gap: "30px",
          marginBottom: "40px"
        }}>
          {/* Pie Chart */}
          <div className="chart-container" style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
              📈 Answer Distribution
            </h3>
            <div style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Pie 
                data={pieData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom',
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Bar Chart */}
          <div className="chart-container" style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
              📊 Performance Overview
            </h3>
            <div style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Bar 
                data={barData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'top',
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Performance Trend */}
          <div className="chart-container" style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
              📈 Performance Trend
            </h3>
            <div style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Line 
                data={trendData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'top',
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Performance by Type */}
          {typeData.labels.length > 0 && (
            <div className="chart-container" style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
            }}>
              <h3 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
                🎯 Performance by Type
              </h3>
              <div style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Bar 
                  data={typeData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'top',
                      },
                    },
                    scales: {
                      x: {
                        stacked: true,
                      },
                      y: {
                        stacked: true,
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Detailed Results */}
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          marginBottom: "30px"
        }}>
          <h3 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
            📋 Detailed Results
          </h3>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {problems?.map((problem, index) => {
              const answer = answers[index];
              return (
                <div key={index} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px",
                  borderBottom: "1px solid #eee",
                  background: answer?.isCorrect ? "#f0fff4" : "#fff5f5"
                }}>
                  <div>
                    <strong>Q{index + 1}:</strong> {problem.question}
                    <br />
                    <small style={{ color: "#666" }}>
                      Type: {problem.type} | Your answer: {answer?.userAnswer || "No answer"}
                    </small>
                  </div>
                  <div style={{
                    color: answer?.isCorrect ? "#4ecdc4" : "#ff6b6b",
                    fontWeight: "bold"
                  }}>
                    {answer?.isCorrect ? "✅ Correct" : "❌ Incorrect"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ textAlign: "center" }}>
          <Link to="/quiz">
            <button style={{
              padding: "15px 30px",
              fontSize: "1.1em",
              background: "linear-gradient(45deg, #4ecdc4, #44a08d)",
              color: "white",
              border: "none",
              borderRadius: "25px",
              cursor: "pointer",
              fontWeight: "bold",
              marginRight: "15px",
              transition: "transform 0.2s"
            }}
            onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.target.style.transform = "scale(1)"}
            >
              🔄 Try Again
            </button>
          </Link>
          
          <Link to="/">
            <button style={{
              padding: "15px 30px",
              fontSize: "1.1em",
              background: "linear-gradient(45deg, #667eea, #764ba2)",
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
              🏠 Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Result;
