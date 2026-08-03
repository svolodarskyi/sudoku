import { THEMES } from '../data/themes'

export default function ThemeSelector({ currentTheme, onSelect }) {
  return (
    <div className="theme-selector">
      <p className="theme-label">Pick your theme!</p>
      <div className="theme-buttons">
        {Object.values(THEMES).map((theme) => (
          <button
            key={theme.id}
            className={`theme-btn ${currentTheme.id === theme.id ? 'active' : ''}`}
            style={currentTheme.id === theme.id ? { background: theme.colors.button, borderColor: theme.colors.button, color: '#fff' } : {}}
            onClick={() => onSelect(theme)}
          >
            <span className="theme-emoji">{theme.emoji}</span>
            <span className="theme-name">{theme.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
