import {
  createContext,
  memo,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
} from 'react'
import { ThemeContext } from '../context/ThemeContext'

const ComboContext = createContext(null)

function comboReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: crypto.randomUUID(),
            name: action.name,
            status: 'open',
          },
        ],
      }
    case 'SET_NAME':
      return { ...state, nameQ: action.value }
    case 'SET_STATUS':
      return { ...state, statusQ: action.value }
    case 'TOGGLE_STATUS':
      return {
        ...state,
        items: state.items.map((it) =>
          it.id === action.id
            ? { ...it, status: it.status === 'open' ? 'closed' : 'open' }
            : it,
        ),
      }
    default:
      return state
  }
}

function ComboDeepLine() {
  const { nameQ } = useContext(ComboContext)
  const { theme } = useContext(ThemeContext)
  return (
    <p className="text-xs text-neutral-600 dark:text-neutral-400">
      из контекста: поиск «{nameQ || '—'}» · тема {theme}
    </p>
  )
}

const MemoRow = memo(function MemoRow({ item, onFlip }) {
  console.log('HookCombo MemoRow', item.name)

  return (
    <li className="flex items-center justify-between gap-2 border-b border-black/20 py-1 text-sm last:border-0 dark:border-white/20">
      <span>{item.name}</span>
      <span className="text-xs text-neutral-500">{item.status}</span>
      <button
        type="button"
        className="border border-black px-2 py-0.5 text-xs dark:border-white"
        onClick={() => onFlip(item.id)}
      >
        статус
      </button>
    </li>
  )
})

function HookCombo() {
  const [draft, setDraft] = useState('')
  const [state, dispatch] = useReducer(comboReducer, {
    items: [],
    nameQ: '',
    statusQ: 'all',
  })

  const filtered = useMemo(() => {
    return state.items.filter((it) => {
      const q = state.nameQ.trim().toLowerCase()
      if (q && !it.name.toLowerCase().includes(q)) return false
      if (state.statusQ === 'open' && it.status !== 'open') return false
      if (state.statusQ === 'closed' && it.status !== 'closed') return false
      return true
    })
  }, [state.items, state.nameQ, state.statusQ])

  const flip = useCallback((id) => {
    dispatch({ type: 'TOGGLE_STATUS', id })
  }, [])

  const onNameFilter = useCallback((e) => {
    dispatch({ type: 'SET_NAME', value: e.target.value })
  }, [])

  const onStatusFilter = useCallback((e) => {
    dispatch({ type: 'SET_STATUS', value: e.target.value })
  }, [])

  const ctxValue = useMemo(
    () => ({ nameQ: state.nameQ }),
    [state.nameQ],
  )

  return (
    <ComboContext.Provider value={ctxValue}>
      <section className="max-w-md space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
        <h2 className="font-semibold">1.7 хуки вместе</h2>

        <ComboDeepLine />

        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            const n = draft.trim()
            if (!n) return
            dispatch({ type: 'ADD', name: n })
            setDraft('')
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="имя"
            className="min-w-[8rem] flex-1 border border-black px-2 py-1 text-sm dark:border-white dark:bg-black dark:text-white"
          />
          <button
            type="submit"
            className="border border-black px-2 py-1 text-sm dark:border-white"
          >
            добавить
          </button>
        </form>

        <div className="flex flex-wrap gap-2 text-sm">
          <input
            value={state.nameQ}
            onChange={onNameFilter}
            placeholder="фильтр по имени"
            className="border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
          />
          <select
            value={state.statusQ}
            onChange={onStatusFilter}
            className="border border-black bg-white px-2 py-1 dark:border-white dark:bg-black dark:text-white"
          >
            <option value="all">все статусы</option>
            <option value="open">open</option>
            <option value="closed">closed</option>
          </select>
        </div>

        <ul className="space-y-1">
          {filtered.length === 0 && (
            <li className="text-sm text-neutral-500">пусто</li>
          )}
          {filtered.map((it) => (
            <MemoRow key={it.id} item={it} onFlip={flip} />
          ))}
        </ul>
      </section>
    </ComboContext.Provider>
  )
}

export default HookCombo
