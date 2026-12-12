import React, { useState, useEffect } from 'react';
import { GamepadIcon, Trophy, Clock, Target, Shuffle, RotateCcw, CheckCircle, XCircle, Star } from 'lucide-react';

const RecyclingGames = () => {
  const [activeGame, setActiveGame] = useState(null);
  const [gameStats, setGameStats] = useState({
    sortingGame: { score: 0, bestScore: 0, gamesPlayed: 0 },
    quizGame: { score: 0, bestScore: 0, gamesPlayed: 0 },
    memoryGame: { score: 0, bestScore: 0, gamesPlayed: 0 }
  });

  // Load saved game stats from localStorage
  useEffect(() => {
    const savedStats = localStorage.getItem('recyclingGameStats');
    if (savedStats) {
      setGameStats(JSON.parse(savedStats));
    }
  }, []);

  // Save game stats to localStorage
  const saveGameStats = (newStats) => {
    setGameStats(newStats);
    localStorage.setItem('recyclingGameStats', JSON.stringify(newStats));
  };

  const games = [
    {
      id: 'sorting',
      title: 'Waste Sorting Challenge',
      description: 'Sort different waste items into the correct recycling bins as fast as possible!',
      icon: '🗂️',
      difficulty: 'Easy',
      points: '10-50 points',
      estimatedTime: '2-5 minutes'
    },
    {
      id: 'quiz',
      title: 'Recycling Knowledge Quiz',
      description: 'Test your knowledge about recycling, waste management, and environmental facts!',
      icon: '🧠',
      difficulty: 'Medium',
      points: '5-25 points',
      estimatedTime: '3-7 minutes'
    },
    {
      id: 'memory',
      title: 'Eco Memory Match',
      description: 'Match pairs of waste items with their recycling categories in this memory game!',
      icon: '🧩',
      difficulty: 'Hard',
      points: '15-60 points',
      estimatedTime: '4-8 minutes'
    }
  ];

  const renderGameCard = (game) => {
    const stats = gameStats[game.id + 'Game'];
    return (
      <div key={game.id} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-100 hover:border-green-300 transition-all duration-300 hover:shadow-xl">
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6">
          <div className="text-4xl mb-3 text-center">{game.icon}</div>
          <h3 className="text-xl font-bold text-center">{game.title}</h3>
        </div>
        
        <div className="p-6">
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">{game.description}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-xs text-gray-500 mb-1">Difficulty</div>
              <div className={`font-semibold ${
                game.difficulty === 'Easy' ? 'text-green-600' :
                game.difficulty === 'Medium' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {game.difficulty}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-xs text-gray-500 mb-1">Time</div>
              <div className="font-semibold text-gray-700">{game.estimatedTime}</div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-3 mb-4">
            <div className="text-xs text-blue-600 mb-1">Rewards</div>
            <div className="font-semibold text-blue-800">{game.points}</div>
          </div>

          {stats && (
            <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
              <div className="text-center">
                <div className="text-gray-500">Best Score</div>
                <div className="font-bold text-green-600">{stats.bestScore}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-500">Last Score</div>
                <div className="font-bold text-blue-600">{stats.score}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-500">Games Played</div>
                <div className="font-bold text-purple-600">{stats.gamesPlayed}</div>
              </div>
            </div>
          )}

          <button
            onClick={() => setActiveGame(game.id)}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Play Now
          </button>
        </div>
      </div>
    );
  };

  if (activeGame) {
    return (
      <div className="min-h-screen bg-gray-50">
        {activeGame === 'sorting' && <WasteSortingGame onExit={() => setActiveGame(null)} onUpdateStats={saveGameStats} gameStats={gameStats} />}
        {activeGame === 'quiz' && <RecyclingQuizGame onExit={() => setActiveGame(null)} onUpdateStats={saveGameStats} gameStats={gameStats} />}
        {activeGame === 'memory' && <EcoMemoryGame onExit={() => setActiveGame(null)} onUpdateStats={saveGameStats} gameStats={gameStats} />}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <GamepadIcon className="w-12 h-12 text-green-600 mr-3" />
          <h1 className="text-4xl font-bold text-gray-800">Recycling Games</h1>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Learn about recycling and waste management through fun, interactive games! 
          Earn points, challenge yourself, and become an eco-warrior!
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {games.map(renderGameCard)}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <Trophy className="w-6 h-6 text-yellow-500 mr-2" />
          Game Statistics
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-green-100 to-green-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-800">
              {gameStats.sortingGame.bestScore + gameStats.quizGame.bestScore + gameStats.memoryGame.bestScore}
            </div>
            <div className="text-green-600">Total Best Score</div>
          </div>
          <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-800">
              {gameStats.sortingGame.gamesPlayed + gameStats.quizGame.gamesPlayed + gameStats.memoryGame.gamesPlayed}
            </div>
            <div className="text-blue-600">Total Games Played</div>
          </div>
          <div className="bg-gradient-to-r from-purple-100 to-purple-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-800">
              {Math.round(((gameStats.sortingGame.bestScore + gameStats.quizGame.bestScore + gameStats.memoryGame.bestScore) / 3) || 0)}
            </div>
            <div className="text-purple-600">Average Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Waste Sorting Game Component
const WasteSortingGame = ({ onExit, onUpdateStats, gameStats }) => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentItem, setCurrentItem] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState('');

  const wasteItems = [
    { name: 'Plastic Bottle', category: 'plastic', icon: '🧴', points: 10 },
    { name: 'Newspaper', category: 'paper', icon: '📰', points: 8 },
    { name: 'Glass Jar', category: 'glass', icon: '🫙', points: 12 },
    { name: 'Aluminum Can', category: 'metal', icon: '🥫', points: 10 },
    { name: 'Apple Core', category: 'organic', icon: '🍎', points: 6 },
    { name: 'Smartphone', category: 'ewaste', icon: '📱', points: 15 },
    { name: 'Cardboard Box', category: 'paper', icon: '📦', points: 8 },
    { name: 'Food Scraps', category: 'organic', icon: '🥬', points: 6 },
    { name: 'Battery', category: 'hazardous', icon: '🔋', points: 20 },
    { name: 'Wine Bottle', category: 'glass', icon: '🍷', points: 12 }
  ];

  const bins = [
    { id: 'plastic', name: 'Plastic Recycling', color: 'bg-blue-500', icon: '♻️' },
    { id: 'paper', name: 'Paper Recycling', color: 'bg-green-500', icon: '📄' },
    { id: 'glass', name: 'Glass Recycling', color: 'bg-yellow-500', icon: '🫙' },
    { id: 'metal', name: 'Metal Recycling', color: 'bg-gray-500', icon: '🥫' },
    { id: 'organic', name: 'Compost', color: 'bg-green-600', icon: '🌱' },
    { id: 'ewaste', name: 'E-Waste', color: 'bg-purple-500', icon: '📱' },
    { id: 'hazardous', name: 'Hazardous', color: 'bg-red-500', icon: '☣️' }
  ];

  useEffect(() => {
    generateNewItem();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameOver]);

  const generateNewItem = () => {
    const randomItem = wasteItems[Math.floor(Math.random() * wasteItems.length)];
    setCurrentItem(randomItem);
    setFeedback('');
  };

  const handleBinClick = (binId) => {
    if (!currentItem || gameOver) return;

    const isCorrect = currentItem.category === binId;
    if (isCorrect) {
      setScore(score + currentItem.points);
      setFeedback(`Correct! +${currentItem.points} points`);
    } else {
      setFeedback(`Wrong! ${currentItem.name} goes in ${bins.find(b => b.id === currentItem.category)?.name}`);
    }

    setTimeout(() => {
      generateNewItem();
    }, 1500);
  };

  const endGame = () => {
    setGameOver(true);
    const newStats = { ...gameStats };
    newStats.sortingGame.score = score;
    newStats.sortingGame.bestScore = Math.max(newStats.sortingGame.bestScore, score);
    newStats.sortingGame.gamesPlayed += 1;
    onUpdateStats(newStats);
  };

  const resetGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameOver(false);
    generateNewItem();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Waste Sorting Challenge</h2>
          <button
            onClick={onExit}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Exit Game
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">{score}</div>
            <div className="text-blue-500">Score</div>
          </div>
          <div className="bg-red-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-red-600">{timeLeft}</div>
            <div className="text-red-500">Time Left</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-green-600">{gameStats.sortingGame.bestScore}</div>
            <div className="text-green-500">Best Score</div>
          </div>
        </div>

        {!gameOver && currentItem && (
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">{currentItem.icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{currentItem.name}</h3>
            <p className="text-gray-600">Drag or click to sort this item into the correct bin!</p>
            {feedback && (
              <div className={`mt-3 p-3 rounded-lg ${feedback.includes('Correct') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {feedback}
              </div>
            )}
          </div>
        )}

        {gameOver && (
          <div className="text-center mb-6">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Game Over!</h3>
            <p className="text-gray-600 mb-4">Final Score: {score} points</p>
            <div className="space-x-4">
              <button
                onClick={resetGame}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg"
              >
                Play Again
              </button>
              <button
                onClick={onExit}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
              >
                Back to Games
              </button>
            </div>
          </div>
        )}

        {!gameOver && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {bins.map((bin) => (
              <button
                key={bin.id}
                onClick={() => handleBinClick(bin.id)}
                className={`${bin.color} hover:opacity-80 text-white p-4 rounded-lg transition-all duration-300 transform hover:scale-105`}
              >
                <div className="text-2xl mb-2">{bin.icon}</div>
                <div className="text-sm font-medium">{bin.name}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Recycling Quiz Game Component  
const RecyclingQuizGame = ({ onExit, onUpdateStats, gameStats }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const questions = [
    {
      question: "How long does it take for a plastic bottle to decompose in a landfill?",
      options: ["50 years", "100 years", "450 years", "1000 years"],
      correct: 2,
      explanation: "Plastic bottles can take 450-1000 years to decompose completely."
    },
    {
      question: "Which material can be recycled infinitely without losing quality?",
      options: ["Paper", "Plastic", "Glass", "Metal"],
      correct: 2,
      explanation: "Glass can be recycled infinitely without any loss in quality or purity."
    },
    {
      question: "What percentage of energy is saved by recycling aluminum cans?",
      options: ["50%", "75%", "85%", "95%"],
      correct: 3,
      explanation: "Recycling aluminum uses 95% less energy than producing new aluminum."
    },
    {
      question: "Which of these items should NOT go in regular recycling?",
      options: ["Newspaper", "Glass bottle", "Pizza box with grease", "Aluminum can"],
      correct: 2,
      explanation: "Greasy pizza boxes contaminate other recyclables and should go in compost or trash."
    },
    {
      question: "How many trees are saved by recycling one ton of paper?",
      options: ["8 trees", "12 trees", "17 trees", "25 trees"],
      correct: 2,
      explanation: "Recycling one ton of paper saves approximately 17 trees."
    },
    {
      question: "Which color of glass is most valuable for recycling?",
      options: ["Clear/White", "Brown", "Green", "All are equal"],
      correct: 0,
      explanation: "Clear glass is most valuable because it can be recycled into any color."
    },
    {
      question: "What happens to food waste in landfills?",
      options: ["It decomposes safely", "It produces methane gas", "It turns into fertilizer", "Nothing happens"],
      correct: 1,
      explanation: "Food waste in landfills produces methane, a potent greenhouse gas."
    },
    {
      question: "Which plastic recycling number is easiest to recycle?",
      options: ["#1 (PET)", "#2 (HDPE)", "#3 (PVC)", "#7 (Other)"],
      correct: 1,
      explanation: "#2 HDPE (milk jugs, detergent bottles) is one of the easiest plastics to recycle."
    }
  ];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 10);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        endGame();
      }
    }, 3000);
  };

  const endGame = () => {
    setGameOver(true);
    const newStats = { ...gameStats };
    newStats.quizGame.score = score;
    newStats.quizGame.bestScore = Math.max(newStats.quizGame.bestScore, score);
    newStats.quizGame.gamesPlayed += 1;
    onUpdateStats(newStats);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameOver(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Recycling Knowledge Quiz</h2>
          <button
            onClick={onExit}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Exit Game
          </button>
        </div>

        {!gameOver && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-bold text-blue-600">Score: {score}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {!gameOver ? (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              {questions[currentQuestion].question}
            </h3>

            <div className="space-y-3 mb-6">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showResult && handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                    showResult
                      ? index === questions[currentQuestion].correct
                        ? 'bg-green-100 border-green-500 text-green-800'
                        : index === selectedAnswer
                        ? 'bg-red-100 border-red-500 text-red-800'
                        : 'bg-gray-100 border-gray-300 text-gray-600'
                      : 'bg-white border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                    {showResult && index === questions[currentQuestion].correct && (
                      <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                    )}
                    {showResult && index === selectedAnswer && index !== questions[currentQuestion].correct && (
                      <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {showResult && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Explanation:</h4>
                <p className="text-blue-700">{questions[currentQuestion].explanation}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <div className="text-4xl font-bold text-green-600 mb-2">{score} points</div>
              <div className="text-green-700">
                You got {score / 10} out of {questions.length} questions correct!
              </div>
              <div className="text-sm text-green-600 mt-2">
                Accuracy: {Math.round((score / (questions.length * 10)) * 100)}%
              </div>
            </div>
            <div className="space-x-4">
              <button
                onClick={resetGame}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg"
              >
                Play Again
              </button>
              <button
                onClick={onExit}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
              >
                Back to Games
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Eco Memory Game Component
const EcoMemoryGame = ({ onExit, onUpdateStats, gameStats }) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);

  const cardPairs = [
    { id: 1, content: '🧴', category: 'Plastic Bottle', points: 10 },
    { id: 2, content: '♻️', category: 'Plastic Recycling', points: 10 },
    { id: 3, content: '📰', category: 'Newspaper', points: 8 },
    { id: 4, content: '📄', category: 'Paper Recycling', points: 8 },
    { id: 5, content: '🫙', category: 'Glass Jar', points: 12 },
    { id: 6, content: '🍷', category: 'Glass Recycling', points: 12 },
    { id: 7, content: '🥫', category: 'Metal Can', points: 10 },
    { id: 8, content: '⚙️', category: 'Metal Recycling', points: 10 },
    { id: 9, content: '🍎', category: 'Food Waste', points: 6 },
    { id: 10, content: '🌱', category: 'Compost', points: 6 },
    { id: 11, content: '📱', category: 'E-Waste', points: 15 },
    { id: 12, content: '🔋', category: 'Special Disposal', points: 15 }
  ];

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameOver]);

  useEffect(() => {
    if (matchedCards.length === cardPairs.length && matchedCards.length > 0) {
      endGame();
    }
  }, [matchedCards]);

  const initializeGame = () => {
    const shuffledCards = [...cardPairs]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        ...card,
        uniqueId: index,
        isFlipped: false,
        isMatched: false
      }));
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setScore(0);
    setGameOver(false);
    setTimeLeft(120);
  };

  const handleCardClick = (cardIndex) => {
    if (gameOver || flippedCards.length === 2) return;
    
    const card = cards[cardIndex];
    if (card.isFlipped || card.isMatched) return;

    const newFlippedCards = [...flippedCards, cardIndex];
    setFlippedCards(newFlippedCards);

    const newCards = [...cards];
    newCards[cardIndex].isFlipped = true;
    setCards(newCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      checkForMatch(newFlippedCards);
    }
  };

  const checkForMatch = (flipped) => {
    const [firstIndex, secondIndex] = flipped;
    const firstCard = cards[firstIndex];
    const secondCard = cards[secondIndex];

    // Check if cards form a pair (same points value means they're related)
    const isMatch = firstCard.points === secondCard.points;

    setTimeout(() => {
      const newCards = [...cards];
      
      if (isMatch) {
        newCards[firstIndex].isMatched = true;
        newCards[secondIndex].isMatched = true;
        setMatchedCards([...matchedCards, firstIndex, secondIndex]);
        setScore(score + firstCard.points);
      } else {
        newCards[firstIndex].isFlipped = false;
        newCards[secondIndex].isFlipped = false;
      }
      
      setCards(newCards);
      setFlippedCards([]);
    }, 1000);
  };

  const endGame = () => {
    setGameOver(true);
    const newStats = { ...gameStats };
    const finalScore = score + (timeLeft * 2); // Bonus for time remaining
    newStats.memoryGame.score = finalScore;
    newStats.memoryGame.bestScore = Math.max(newStats.memoryGame.bestScore, finalScore);
    newStats.memoryGame.gamesPlayed += 1;
    onUpdateStats(newStats);
  };

  const resetGame = () => {
    initializeGame();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Eco Memory Match</h2>
          <button
            onClick={onExit}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Exit Game
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-blue-600">{score}</div>
            <div className="text-blue-500 text-sm">Score</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-green-600">{moves}</div>
            <div className="text-green-500 text-sm">Moves</div>
          </div>
          <div className="bg-red-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-red-600">{timeLeft}</div>
            <div className="text-red-500 text-sm">Time Left</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-purple-600">{matchedCards.length / 2}</div>
            <div className="text-purple-500 text-sm">Pairs Found</div>
          </div>
        </div>

        {!gameOver ? (
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mb-6">
            {cards.map((card, index) => (
              <button
                key={card.uniqueId}
                onClick={() => handleCardClick(index)}
                className={`aspect-square rounded-lg border-2 transition-all duration-500 transform ${
                  card.isFlipped || card.isMatched
                    ? 'bg-white border-green-400 text-2xl'
                    : 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-500 hover:from-blue-500 hover:to-blue-700'
                } ${
                  card.isMatched ? 'opacity-75' : 'hover:scale-105'
                }`}
                disabled={card.isFlipped || card.isMatched || gameOver}
              >
                {card.isFlipped || card.isMatched ? (
                  <div className="h-full flex flex-col items-center justify-center">
                    <div className="text-xl mb-1">{card.content}</div>
                    <div className="text-xs text-gray-600 text-center px-1">
                      {card.category.split(' ').map(word => word.charAt(0)).join('')}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-white text-xl font-bold">
                    ?
                  </div>
                )}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              {matchedCards.length === cardPairs.length ? 'Congratulations!' : 'Time\'s Up!'}
            </h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {score + (timeLeft * 2)} points
              </div>
              <div className="text-green-700 mb-2">
                Base Score: {score} + Time Bonus: {timeLeft * 2}
              </div>
              <div className="text-sm text-green-600">
                Pairs Found: {matchedCards.length / 2} / {cardPairs.length / 2} | Moves: {moves}
              </div>
            </div>
            <div className="space-x-4">
              <button
                onClick={resetGame}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg"
              >
                Play Again
              </button>
              <button
                onClick={onExit}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
              >
                Back to Games
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecyclingGames;