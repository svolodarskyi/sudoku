// ── Helpers ───────────────────────────────────────────────────────────────────

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ── Complete-grid generator (backtracking + randomisation) ────────────────────

function canPlace(grid, r, c, v) {
  for (let i = 0; i < 4; i++) {
    if (grid[r][i] === v) return false   // row clash
    if (grid[i][c] === v) return false   // col clash
  }
  // 2×2 box clash
  const br = (r >> 1) << 1
  const bc = (c >> 1) << 1
  for (let dr = 0; dr < 2; dr++)
    for (let dc = 0; dc < 2; dc++)
      if (grid[br + dr][bc + dc] === v) return false
  return true
}

function fillGrid(grid) {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c] !== 0) continue
      for (const v of shuffle([1, 2, 3, 4])) {
        if (canPlace(grid, r, c, v)) {
          grid[r][c] = v
          if (fillGrid(grid)) return true
          grid[r][c] = 0
        }
      }
      return false   // dead end – backtrack
    }
  }
  return true   // all cells filled
}

function generateFullGrid() {
  const grid = Array.from({ length: 4 }, () => [0, 0, 0, 0])
  fillGrid(grid)
  return grid
}

// ── Unique-solution check (used only for hard) ────────────────────────────────

function countSolutions(puzzle) {
  const g = puzzle.map(r => [...r])
  let count = 0

  function solve() {
    if (count >= 2) return
    // Find first empty cell
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (g[r][c] !== 0) continue
        for (const v of [1, 2, 3, 4]) {
          if (canPlace(g, r, c, v)) {
            g[r][c] = v
            solve()
            g[r][c] = 0
          }
        }
        return   // tried all values for this cell
      }
    }
    count++   // reached here = fully filled
  }

  solve()
  return count
}

// ── Puzzle generator ──────────────────────────────────────────────────────────
//
// Easy  – remove exactly 1 cell per row (4 blanks total).
//         Always unique: the missing value in every row is forced by
//         the row itself (3 knowns identify the 4th).
//
// Hard  – remove exactly 2 cells per row (8 blanks total).
//         For each row we try random column pairs; we keep a pair only
//         if the overall puzzle still has a unique solution.
//         If no valid pair exists for a row (rare) we fall back to 1 removal.

export function generatePuzzle(difficulty = 'easy') {
  const solution = generateFullGrid()
  const puzzle   = solution.map(r => [...r])

  for (let r = 0; r < 4; r++) {
    const cols = shuffle([0, 1, 2, 3])

    if (difficulty === 'easy') {
      // Pick any column – always unique because the row forces the value
      puzzle[r][cols[0]] = 0

    } else {
      // Try every pair of columns; keep the first one that stays unique
      let placed = 0
      for (const c of cols) {
        if (placed === 2) break
        const backup = puzzle[r][c]
        puzzle[r][c] = 0
        if (countSolutions(puzzle) === 1) {
          placed++
        } else {
          puzzle[r][c] = backup   // restore – would break uniqueness
        }
      }
    }
  }

  return { puzzle, solution }
}
