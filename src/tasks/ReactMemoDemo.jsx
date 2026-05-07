import { memo, useCallback, useState } from 'react'

const MemoChild = memo(function MemoChild({ label, onPing }) {
  console.log('MemoChild render')

  return (
    <div className="border border-black p-2 text-sm dark:border-white">
      <p>
        Дочерний (memo): <strong>{label}</strong>
      </p>
      <button
        type="button"
        className="mt-1 border border-black px-2 py-0.5 text-xs dark:border-white"
        onClick={onPing}
      >
        Обновить только label
      </button>
    </div>
  )
})

function ReactMemoDemo() {
  const [noise, setNoise] = useState(0)
  const [label, setLabel] = useState('v1')
  const [useStableCallback, setUseStableCallback] = useState(true)

  const onPingStable = useCallback(() => {
    setLabel((s) => `${s}·`)
  }, [])

  const onPingUnstable = () => {
    setLabel((s) => `${s}·`)
  }

  const onPing = useStableCallback ? onPingStable : onPingUnstable

  return (
    <section className="max-w-sm space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">1.6 React.memo</h2>

      <p className="text-xs text-neutral-600 dark:text-neutral-400">
        Кнопка «Шум» меняет только noise — смотри консоль.
      </p>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <button
          type="button"
          className="border border-black px-2 py-1 dark:border-white"
          onClick={() => setNoise((n) => n + 1)}
        >
          Шум (noise = {noise})
        </button>

        <label className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={useStableCallback}
            onChange={() => setUseStableCallback((v) => !v)}
          />
          <span>onPing через useCallback</span>
        </label>
      </div>

      <MemoChild label={label} onPing={onPing} />

      <p className="text-xs text-neutral-600 dark:text-neutral-400">
        Без useCallback родитель каждый раз даёт новый onPing → memo спасает мало и
        дочерний рендерится при «Шум».
      </p>
    </section>
  )
}

export default ReactMemoDemo
