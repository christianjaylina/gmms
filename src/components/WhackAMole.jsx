import { useState, useEffect, useCallback } from 'react';
import './WhackAMole.css';

function WhackAMole() {
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeMole, setActiveMole] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [difficulty, setDifficulty] = useState('medium');
  const [hitMole, setHitMole] = useState(null);
  const [missedClick, setMissedClick] = useState(null);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('whackamole-highscore');
    return saved ? parseInt(saved) : 0;
  });

  const difficultySettings = {
    easy: { moleTime: 1200, spawnRate: 1000 },
    medium: { moleTime: 900, spawnRate: 800 },
    hard: { moleTime: 600, spawnRate: 600 }
  };

  // Game timer
  useEffect(() => {
    let timer;
    if (gameStarted && !gameOver && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && gameStarted) {
      endGame();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameStarted, gameOver]);

  // Mole spawning
  useEffect(() => {
    let moleTimer;
    if (gameStarted && !gameOver) {
      const { moleTime, spawnRate } = difficultySettings[difficulty];
      
      moleTimer = setInterval(() => {
        const randomHole = Math.floor(Math.random() * 9);
        setActiveMole(randomHole);
        
        setTimeout(() => {
          setActiveMole(prev => prev === randomHole ? null : prev);
        }, moleTime);
      }, spawnRate);
    }
    return () => clearInterval(moleTimer);
  }, [gameStarted, gameOver, difficulty]);

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    setActiveMole(null);
  };

  const endGame = useCallback(() => {
    setGameOver(true);
    setGameStarted(false);
    setActiveMole(null);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('whackamole-highscore', score.toString());
    }
  }, [score, highScore]);

  const whackMole = (index) => {
    if (!gameStarted || gameOver) return;

    if (index === activeMole) {
      setScore(prev => prev + 10);
      setHitMole(index);
      setActiveMole(null);
      setTimeout(() => setHitMole(null), 200);
    } else {
      setMissedClick(index);
      setTimeout(() => setMissedClick(null), 200);
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    setActiveMole(null);
  };

  // Start screen
  if (!gameStarted && !gameOver) {
    return (
      <div className="whack-container">
        <div className="start-card">
          <h2>🔨 Whack-a-Mole</h2>
          <p className="start-description">Whack as many moles as you can in 30 seconds!</p>
          
          <div className="difficulty-selector">
            <label>Difficulty:</label>
            <div className="difficulty-buttons">
              <button 
                className={`diff-btn ${difficulty === 'easy' ? 'active' : ''}`}
                onClick={() => setDifficulty('easy')}
              >
                Easy
              </button>
              <button 
                className={`diff-btn ${difficulty === 'medium' ? 'active' : ''}`}
                onClick={() => setDifficulty('medium')}
              >
                Medium
              </button>
              <button 
                className={`diff-btn ${difficulty === 'hard' ? 'active' : ''}`}
                onClick={() => setDifficulty('hard')}
              >
                Hard
              </button>
            </div>
          </div>

          <div className="start-info">
            <div className="info-item">🎯 Tap/Click on moles to whack them</div>
            <div className="info-item">⏱️ 30 seconds to score big</div>
            <div className="info-item">🏆 High Score: {highScore}</div>
          </div>
          
          <button className="start-btn" onClick={startGame}>
            Start Game
          </button>
        </div>
      </div>
    );
  }

  // Game over screen
  if (gameOver) {
    return (
      <div className="whack-container">
        <div className="result-card">
          <h2>⏰ Time's Up!</h2>
          <div className="final-score">
            <span className="score-label">Your Score</span>
            <span className="score-number">{score}</span>
          </div>
          {score >= highScore && score > 0 && (
            <div className="new-highscore">🎉 New High Score!</div>
          )}
          <p className="score-message">
            {score >= 200 ? "🌟 Amazing! You're a pro!" :
             score >= 150 ? "🔥 Great job!" :
             score >= 100 ? "👍 Nice work!" :
             score >= 50 ? "💪 Keep practicing!" :
             "🎮 Try again!"}
          </p>
          <div className="result-buttons">
            <button className="play-again-btn" onClick={startGame}>
              Play Again
            </button>
            <button className="menu-btn" onClick={resetGame}>
              Main Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Game screen
  return (
    <div className="whack-container">
      <div className="game-header">
        <div className="stat-box">
          <span className="stat-label">Score</span>
          <span className="stat-value">{score}</span>
        </div>
        <div className={`stat-box timer ${timeLeft <= 10 ? 'warning' : ''}`}>
          <span className="stat-label">Time</span>
          <span className="stat-value">{timeLeft}s</span>
        </div>
      </div>

      <div className="game-board">
        {[...Array(9)].map((_, index) => (
          <div 
            key={index} 
            className={`hole ${hitMole === index ? 'hit' : ''} ${missedClick === index ? 'missed' : ''}`}
            onClick={() => whackMole(index)}
          >
            <div className="hole-dirt"></div>
            <div className={`mole ${activeMole === index ? 'active' : ''}`}>
              <div className="mole-face">
                <div className="mole-eyes">
                  <div className="eye"></div>
                  <div className="eye"></div>
                </div>
                <div className="mole-nose"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="quit-btn" onClick={resetGame}>
        Quit Game
      </button>
    </div>
  );
}

export default WhackAMole;
