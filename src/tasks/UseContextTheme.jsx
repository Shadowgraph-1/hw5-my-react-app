import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

function UseContextTheme() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className="border-b border-black px-4 py-3 dark:border-white">
      <div className="mx-auto flex max-w-2xl items-center justify-between">
        <h1 className="text-lg font-bold">Hooks</h1>
        <button
          type="button"
          className="border border-black bg-white px-3 py-1 text-sm text-black dark:border-white dark:bg-black dark:text-white"
          onClick={toggleTheme}
        >
          тема: {theme}
        </button>
      </div>
    </header>
  )
}

export default UseContextTheme
