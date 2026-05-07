import { useEffect, useReducer, useState } from 'react'

function reducer(todos, action) {
  switch (action.type) {
    case 'ADD_TODO': {
      const text = action.text?.trim()
      if (!text) return todos
      return [...todos, { id: crypto.randomUUID(), text, done: false }]
    }
    case 'TOGGLE_TODO':
      return todos.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      )
    case 'DELETE_TODO':
      return todos.filter((t) => t.id !== action.id)
    default:
      return todos
  }
}

function loadTodos() {
  try {
    const raw = localStorage.getItem('todos')
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function UseReducerTodos() {
  const [text, setText] = useState('')
  const [todos, dispatch] = useReducer(reducer, undefined, loadTodos)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  return (
    <section className="max-w-sm space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">1.5 useReducer</h2>

      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          dispatch({ type: 'ADD_TODO', text })
          setText('')
        }}
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введите текст"
          className="min-w-0 flex-1 border border-black bg-white px-2 py-1.5 text-sm text-black dark:border-white dark:bg-black dark:text-white"
        />
        <button
          type="submit"
          className="border border-black bg-white px-2 py-1.5 text-sm text-black dark:border-white dark:bg-black dark:text-white"
        >
          Добавить
        </button>
      </form>

      <ul className="space-y-2">
        {todos.length === 0 && (
          <li className="text-sm text-neutral-500 dark:text-neutral-400">
            Пока пусто
          </li>
        )}
        {todos.map((t) => (
          <li
            key={t.id}
            className="flex items-center gap-2 border-b border-black/20 py-1 last:border-0 dark:border-white/20"
          >
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={t.done}
              onChange={() => dispatch({ type: 'TOGGLE_TODO', id: t.id })}
            />
            <span
              className={`min-w-0 flex-1 text-sm ${t.done ? 'text-neutral-500 line-through' : ''}`}
            >
              {t.text}
            </span>
            <button
              type="button"
              onClick={() => dispatch({ type: 'DELETE_TODO', id: t.id })}
              className="shrink-0 border border-black bg-white px-1.5 py-0.5 text-xs text-black dark:border-white dark:bg-black dark:text-white"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default UseReducerTodos
