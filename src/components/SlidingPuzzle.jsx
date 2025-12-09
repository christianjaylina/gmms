import { useState, useEffect } from 'react';
import './SlidingPuzzle.css';

function SlidingPuzzle() {
  const [tiles, setTiles] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gridSize, setGridSize] = useState(3);

  const totalTiles = gridSize * gridSize;

  useEffect(() => {
    initGame();
  }, [gridSize]);

  useEffect(() => {
    let interval;
    if (isPlaying && !isWon) {
      interval = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isWon]);

  const initGame = () => {
    const newTiles = shuffleTiles();
    setTiles(newTiles);
    setMoves(0);
    setIsWon(false);
    setTime(0);
    setIsPlaying(false);
  };

  const shuffleTiles = () => {
    // Create solved state: [1, 2, 3, ..., n-1, 0]
    let arr = Array.from({ length: totalTiles - 1 }, (_, i) => i + 1);
    arr.push(0); // 0 represents empty tile

    // Shuffle with Fisher-Yates
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    // Ensure puzzle is solvable
    if (!isSolvable(arr)) {
      // Swap first two non-zero tiles to make it solvable
      const idx1 = arr.findIndex(x => x !== 0);
      const idx2 = arr.findIndex((x, i) => x !== 0 && i !== idx1);
      [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
    }

    return arr;
  };

  const isSolvable = (puzzle) => {
    let inversions = 0;
    const arr = puzzle.filter(x => x !== 0);
    
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) inversions++;
      }
    }

    if (gridSize % 2 === 1) {
      return inversions % 2 === 0;
    } else {
      const emptyRow = Math.floor(puzzle.indexOf(0) / gridSize);
      const emptyRowFromBottom = gridSize - emptyRow;
      return (inversions + emptyRowFromBottom) % 2 === 1;
    }
  };

  const checkWin = (currentTiles) => {
    for (let i = 0; i < totalTiles - 1; i++) {
      if (currentTiles[i] !== i + 1) return false;
    }
    return currentTiles[totalTiles - 1] === 0;
  };

  const handleTileClick = (index) => {
    if (isWon) return;
    
    if (!isPlaying) setIsPlaying(true);

    const emptyIndex = tiles.indexOf(0);
    const row = Math.floor(index / gridSize);
    const col = index % gridSize;
    const emptyRow = Math.floor(emptyIndex / gridSize);
    const emptyCol = emptyIndex % gridSize;

    // Check if tile is adjacent to empty space
    const isAdjacent = 
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow);

    if (isAdjacent) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      setMoves(moves + 1);

      if (checkWin(newTiles)) {
        setIsWon(true);
        setIsPlaying(false);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTileColor = (value) => {
    if (value === 0) return 'transparent';
    const hue = (value * 360 / totalTiles) % 360;
    return `hsl(${hue}, 70%, 60%)`;
  };

  return (
    <div className="puzzle-container">
      <div className="puzzle-header">
        <div className="size-selector">
          <label>Grid Size: </label>
          <select value={gridSize} onChange={(e) => setGridSize(Number(e.target.value))}>
            <option value={3}>3 x 3</option>
            <option value={4}>4 x 4</option>
            <option value={5}>5 x 5</option>
          </select>
        </div>
        <button className="new-game-btn" onClick={initGame}>
          🔄 New Game
        </button>
      </div>

      <div className="stats">
        <div className="stat">
          <span className="stat-label">Moves</span>
          <span className="stat-value">{moves}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Time</span>
          <span className="stat-value">{formatTime(time)}</span>
        </div>
      </div>

      {isWon && (
        <div className="win-message">
          🎉 Congratulations! You solved it in {moves} moves!
        </div>
      )}

      <div 
        className="puzzle-grid" 
        style={{ 
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          width: `${gridSize * 80}px`,
          height: `${gridSize * 80}px`
        }}
      >
        {tiles.map((tile, index) => (
          <div
            key={index}
            className={`tile ${tile === 0 ? 'empty' : ''} ${isWon ? 'won' : ''}`}
            style={{
              backgroundColor: getTileColor(tile),
              fontSize: gridSize > 4 ? '1.2rem' : '1.5rem'
            }}
            onClick={() => handleTileClick(index)}
          >
            {tile !== 0 && tile}
          </div>
        ))}
      </div>

      <div className="instructions">
        <p>Click a tile adjacent to the empty space to move it.</p>
        <p>Arrange numbers from 1 to {totalTiles - 1} in order.</p>
      </div>
    </div>
  );
}

export default SlidingPuzzle;
