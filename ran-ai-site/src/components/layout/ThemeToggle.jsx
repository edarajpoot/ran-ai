import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

/** Round sun/moon button that switches between dark and light mode. */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Dark mode' : 'Light mode'}
    >
      <span className={isLight ? 'theme-icon' : 'theme-icon is-shown'}>
        <Moon size={18} aria-hidden="true" />
      </span>
      <span className={isLight ? 'theme-icon is-shown' : 'theme-icon'}>
        <Sun size={18} aria-hidden="true" />
      </span>
    </button>
  )
}
