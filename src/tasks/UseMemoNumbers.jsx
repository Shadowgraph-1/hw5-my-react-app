import { useMemo, useState } from 'react'

function UseMemoNumbers() {
  const [numbers, setNumbers] = useState([])

  const generateNumbers = () => {
    const next = []
    for (let i = 0; i < 8; i++) {
      next.push(Math.floor(Math.random() * 100) + 1)
    }
    setNumbers(next)
  }

  const sum = useMemo(() => {
    return numbers.reduce((a, b) => a + b, 0)
  }, [numbers])

  return (
    <section className="space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">1.3 useMemo</h2>
      <button
        type="button"
        className="border border-black bg-white px-3 py-1.5 text-sm text-black dark:border-white dark:bg-black dark:text-white"
        onClick={generateNumbers}
      >
        Сгенерировать новый массив
      </button>
      {numbers.length === 0 ? (
        <p className="text-sm text-neutral-500">Нажми кнопку выше</p>
      ) : (
        <>
          <p className="text-sm">Числа: {numbers.join(', ')}</p>
          <p className="text-lg">
            Сумма: <strong>{sum}</strong>
          </p>
        </>
      )}
    </section>
  )
}

export default UseMemoNumbers
