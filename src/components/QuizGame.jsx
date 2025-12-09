import { useState, useEffect } from 'react';
import './QuizGame.css';

const quizQuestions = [
  {
    question: "Which programming language is known as the 'mother of all languages'?",
    options: ["Python", "C", "Java", "Assembly"],
    correct: 1
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Management Language"],
    correct: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Google", "Netscape", "Apple"],
    correct: 2
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
    correct: 1
  },
  {
    question: "Which data structure uses LIFO (Last In, First Out)?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    correct: 2
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    options: ["#", "//", "/* */", "--"],
    correct: 1
  },
  {
    question: "Which language is primarily used for iOS app development?",
    options: ["Kotlin", "Swift", "Java", "C#"],
    correct: 1
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Advanced Program Integration", "Automated Protocol Interface", "Application Process Integration"],
    correct: 0
  },
  {
    question: "Which of these is NOT a JavaScript framework/library?",
    options: ["React", "Angular", "Django", "Vue"],
    correct: 2
  },
  {
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correct: 1
  },
  {
    question: "Which programming language uses indentation for code blocks?",
    options: ["Java", "C++", "Python", "JavaScript"],
    correct: 2
  },
  {
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Question Language", "Sequential Query Logic", "Standard Query Language"],
    correct: 0
  },
  {
    question: "Which Git command is used to create a new branch?",
    options: ["git new", "git branch", "git create", "git init"],
    correct: 1
  },
  {
    question: "What is the default port number for HTTP?",
    options: ["443", "21", "80", "8080"],
    correct: 2
  },
  {
    question: "Which keyword is used to define a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    correct: 2
  }
];

function QuizGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    if (gameStarted && !showResult && !isAnswered && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleTimeout();
    }
  }, [timeLeft, showResult, isAnswered]);

  const handleTimeout = () => {
    setIsAnswered(true);
    setTimeout(() => {
      nextQuestion();
    }, 1500);
  };

  const handleAnswer = (optionIndex) => {
    if (isAnswered) return;
    
    setSelectedAnswer(optionIndex);
    setIsAnswered(true);
    
    if (optionIndex === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      nextQuestion();
    }, 1500);
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(15);
    setGameStarted(false);
  };

  const startQuiz = () => {
    setGameStarted(true);
  };

  if (!gameStarted) {
    return (
      <div className="quiz-container">
        <div className="start-card">
          <h2>💻 IT Quiz Game</h2>
          <p className="start-description">Test your programming & IT knowledge with {quizQuestions.length} questions!</p>
          <div className="start-info">
            <div className="info-item">⏱️ 15 seconds per question</div>
            <div className="info-item">🎯 Topics: Programming, Web Dev, Data Structures</div>
            <div className="info-item">🏆 Try to get a perfect score!</div>
          </div>
          <button className="start-btn" onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  const getOptionClass = (index) => {
    if (!isAnswered) return '';
    if (index === quizQuestions[currentQuestion].correct) return 'correct';
    if (index === selectedAnswer && selectedAnswer !== quizQuestions[currentQuestion].correct) return 'wrong';
    return '';
  };

  if (showResult) {
    return (
      <div className="quiz-container">
        <div className="result-card">
          <h2>🎉 Quiz Complete!</h2>
          <div className="score-display">
            <span className="score-number">{score}</span>
            <span className="score-total">/ {quizQuestions.length}</span>
          </div>
          <p className="score-message">
            {score === quizQuestions.length ? "Perfect Score! 🌟" :
             score >= quizQuestions.length * 0.7 ? "Great Job! 👏" :
             score >= quizQuestions.length * 0.5 ? "Good Effort! 👍" :
             "Keep Practicing! 💪"}
          </p>
          <button className="restart-btn" onClick={restartQuiz}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="progress">
          Question {currentQuestion + 1} / {quizQuestions.length}
        </div>
        <div className={`timer ${timeLeft <= 5 ? 'timer-warning' : ''}`}>
          ⏱️ {timeLeft}s
        </div>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentQuestion) / quizQuestions.length) * 100}%` }}
        />
      </div>

      <div className="question-card">
        <h2 className="question">{quizQuestions[currentQuestion].question}</h2>
        
        <div className="options">
          {quizQuestions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${getOptionClass(index)}`}
              onClick={() => handleAnswer(index)}
              disabled={isAnswered}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="score-tracker">
        Score: {score}
      </div>
    </div>
  );
}

export default QuizGame;
