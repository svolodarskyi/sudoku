export function CircleShape() {
  return (
    <svg viewBox="0 0 100 100" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="44" fill="#E8534A" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#c0392b" strokeWidth="3" />
    </svg>
  )
}

export function TriangleShape() {
  return (
    <svg viewBox="0 0 100 100" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,6 96,91 4,91" fill="#F5A623" stroke="#d4890a" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

export function DiamondShape() {
  return (
    <svg viewBox="0 0 100 100" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,4 96,50 50,96 4,50" fill="#4A90D9" stroke="#2c6fa8" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

export function StarShape() {
  return (
    <svg viewBox="0 0 100 100" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg">
      <polygon
        points="50,4 61,36 96,36 68,57 79,91 50,70 21,91 32,57 4,36 39,36"
        fill="#9B59B6"
        stroke="#7d3c98"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}
