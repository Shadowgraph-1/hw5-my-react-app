import { memo, useCallback, useState } from 'react'

const ItemList = memo(function ItemList({ count, onAdd }) {
  console.log('ItemList render')

  return (
    <div className="space-y-2 border-t border-black pt-3 dark:border-white">
      <p className="text-sm">строк в списке: {count}</p>
      <button
        type="button"
        className="border border-black bg-white px-2 py-1 text-sm text-black dark:border-white dark:bg-black dark:text-white"
        onClick={onAdd}
      >
        +1 к count
      </button>
      <ul className="list-inside list-decimal text-sm">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>{i + 1}</li>
        ))}
      </ul>
    </div>
  )
})

function UseCallbackCounter() {
  const [count, setCount] = useState(0)
  const [tick, setTick] = useState(0)
  const [stableOnAdd, setStableOnAdd] = useState(false)

  const increment = () => setCount((c) => c + 1)
  const incrementStable = useCallback(() => setCount((c) => c + 1), [])

  const onAdd = stableOnAdd ? incrementStable : increment

  return (
    <section className="max-w-sm space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">1.2 useCallback</h2>
      <div className="text-lg">
        count: <strong>{count}</strong> · tick: <strong>{tick}</strong>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={stableOnAdd}
          onChange={() => setStableOnAdd((v) => !v)}
        />
        onAdd через useCallback
      </label>

      <div>
        <button
          type="button"
          className="border border-black bg-white px-2 py-1 text-sm text-black dark:border-white dark:bg-black dark:text-white"
          onClick={() => setTick((t) => t + 1)}
        >
          Только tick
        </button>
      </div>

      <ItemList count={count} onAdd={onAdd} />
    </section>
  )
}

export default UseCallbackCounter
