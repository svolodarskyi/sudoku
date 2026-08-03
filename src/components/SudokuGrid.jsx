import { useState, useEffect } from 'react'

export default function SudokuGrid({ puzzle, solution, theme, onWin }) {
  const [grid, setGrid] = useState([])
  const [drag, setDrag] = useState(null)
  // drag = { value, originX, originY, x, y, returning }

  useEffect(() => {
    setGrid(puzzle.map(row => [...row]))
    setDrag(null)
  }, [puzzle])

  function handleSymbolPointerDown(e, value) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    const originX = rect.left + rect.width / 2
    const originY = rect.top + rect.height / 2
    setDrag({ value, originX, originY, x: e.clientX, y: e.clientY, returning: false })
  }

  useEffect(() => {
    if (!drag || drag.returning) return

    function onMove(e) {
      const x = e.clientX ?? e.touches?.[0]?.clientX
      const y = e.clientY ?? e.touches?.[0]?.clientY
      if (x == null) return
      setDrag(d => d && !d.returning ? { ...d, x, y } : d)
    }

    function onUp(e) {
      const x = e.clientX ?? e.changedTouches?.[0]?.clientX
      const y = e.clientY ?? e.changedTouches?.[0]?.clientY

      const elements = document.elementsFromPoint(x, y)
      const cellEl = elements.find(el => el.dataset?.cell)

      if (cellEl) {
        const [r, c] = cellEl.dataset.cell.split('-').map(Number)
        if (puzzle[r][c] === 0 && solution[r][c] === drag.value) {
          const newGrid = grid.map(row => [...row])
          newGrid[r][c] = drag.value
          setGrid(newGrid)
          setDrag(null)
          if (newGrid.every(row => row.every(cell => cell !== 0))) onWin()
          return
        }
      }

      // Wrong drop → bounce back
      setDrag(d => d ? { ...d, returning: true } : null)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [drag, puzzle, solution, grid, onWin])

  const colors = theme.colors
  const dx = drag ? drag.x - drag.originX : 0
  const dy = drag ? drag.y - drag.originY : 0

  return (
    <div className="game-area">
      <div
        className="sudoku-grid"
        style={{ '--border-color': colors.border }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isFixed = puzzle[r][c] !== 0
            return (
              <div
                key={`${r}-${c}`}
                data-cell={`${r}-${c}`}
                className={[
                  'sudoku-cell',
                  isFixed ? 'fixed' : 'editable',
                  c === 1 ? 'box-border-right' : '',
                  r === 1 ? 'box-border-bottom' : '',
                ].join(' ')}
                style={{
                  background: isFixed ? colors.cellFixed : colors.cell,
                  borderColor: colors.border,
                }}
              >
                {cell !== 0 && (
                  <span className="cell-symbol">{theme.symbols[cell - 1]}</span>
                )}
              </div>
            )
          })
        )}
      </div>

      <div className="symbol-picker">
        {theme.symbols.map((sym, i) => {
          const isDragging = drag && !drag.returning && drag.value === i + 1
          return (
            <button
              key={i}
              className={`symbol-btn ${isDragging ? 'dragging' : ''}`}
              style={{ background: colors.selectorBg, borderColor: colors.border }}
              onPointerDown={(e) => handleSymbolPointerDown(e, i + 1)}
            >
              {sym}
            </button>
          )
        })}
      </div>

      {drag && (
        <div
          className="drag-ghost"
          style={{
            left: drag.originX,
            top: drag.originY,
            transform: `translate(calc(-50% + ${drag.returning ? 0 : dx}px), calc(-50% + ${drag.returning ? 0 : dy}px)) scale(${drag.returning ? 1 : 1.25})`,
            transition: drag.returning
              ? 'transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1)'
              : 'none',
          }}
          onTransitionEnd={() => setDrag(null)}
        >
          {theme.symbols[drag.value - 1]}
        </div>
      )}
    </div>
  )
}
