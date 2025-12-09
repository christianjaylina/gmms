import { useState } from 'react';
import QuizGame from './components/QuizGame';
import WhackAMole from './components/WhackAMole';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('quiz');

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎮 Mini Games</h1>
        <p>Choose a game and have fun!</p>
      </header>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          💻 Quiz Game
        </button>
        <button
          className={`tab ${activeTab === 'whack' ? 'active' : ''}`}
          onClick={() => setActiveTab('whack')}
        >
          🔨 Whack-a-Mole
        </button>
      </div>

      <main className="game-container">
        {activeTab === 'quiz' && <QuizGame />}
        {activeTab === 'whack' && <WhackAMole />}
      </main>

      <footer className="app-footer">
        Are you having fun? Follow me on <a href="https://www.facebook.com/raeraillie">Facebook</a>
      </footer>
    </div>
  );
}

export default App;
