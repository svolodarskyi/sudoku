import { useState, useCallback } from 'react'
import Confetti from 'react-confetti'
import ThemeSelector from './components/ThemeSelector'
import SudokuGrid from './components/SudokuGrid'
import { THEMES } from './data/themes'
import { generatePuzzle } from './data/generator'
import './App.css'

function useWindowSize() {
  const [size] = useState({ width: window.innerWidth, height: window.innerHeight })
  return size
}

export default function App() {
  const [theme, setTheme] = useState(THEMES.geometric)
  const [difficulty, setDifficulty] = useState('easy')
  const [{ puzzle, solution }, setPuzzle] = useState(() => generatePuzzle('easy'))
  const [won, setWon] = useState(false)
  const [generating, setGenerating] = useState(false)
  const { width, height } = useWindowSize()

  const handleWin = useCallback(() => setWon(true), [])

  function newGame(diff = difficulty) {
    setGenerating(true)
    setWon(false)
    // Defer to next tick so the spinner renders before the CPU work
    setTimeout(() => {
      setPuzzle(generatePuzzle(diff))
      setGenerating(false)
    }, 20)
  }

  function handleDifficulty(diff) {
    setDifficulty(diff)
    newGame(diff)
  }

  function handleThemeChange(newTheme) {
    setTheme(newTheme)
    setWon(false)
  }

  const colors = theme.colors

  return (
    <div className="app" style={{ background: colors.bg }}>
      {won && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={400}
          gravity={0.2}
        />
      )}

      <header className="app-header" style={{ background: colors.header }}>
        <h1>{theme.emoji} Sudoku Fun! {theme.emoji}</h1>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <ThemeSelector currentTheme={theme} onSelect={handleThemeChange} />

          <div className="difficulty-toggle" style={{ '--active-color': colors.button }}>
            <button
              className={`diff-btn ${difficulty === 'easy' ? 'active' : ''}`}
              onClick={() => handleDifficulty('easy')}
            >
              Easy
            </button>
            <button
              className={`diff-btn ${difficulty === 'medium' ? 'active' : ''}`}
              onClick={() => handleDifficulty('medium')}
            >
              Hard
            </button>
          </div>

          <button
            className="new-game-btn"
            style={{ background: colors.button, opacity: generating ? 0.6 : 1 }}
            onClick={() => newGame()}
            disabled={generating}
          >
            {generating ? '...' : 'New Puzzle'}
          </button>
        </div>

        <div className="game-column">
          {won ? (
            <div className="win-screen">
              <div className="win-message">
                <p className="win-title">🎉 You did it! 🎉</p>
                <p className="win-subtitle">Amazing job! You solved the puzzle!</p>
                <button
                  className="new-game-btn"
                  style={{ background: colors.button }}
                  onClick={() => newGame()}
                >
                  Play Again!
                </button>
              </div>
            </div>
          ) : (
            <SudokuGrid
              key={`${JSON.stringify(puzzle)}`}
              puzzle={puzzle}
              solution={solution}
              theme={theme}
              onWin={handleWin}
            />
          )}
        </div>
      </main>
    </div>
  )
}
