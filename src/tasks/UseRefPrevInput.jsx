import { useEffect, useRef, useState } from 'react'

function UseRefPrevInput() {
  const [value, setValue] = useState('')
  const [showPrev, setShowPrev] = useState('')

  const refFocus = useRef(null)
  const refPrev = useRef('')

  const focusInput = () => {
    if (refFocus.current) refFocus.current.focus()
  }

  const onChange = (e) => {
    const next = e.target.value
    refPrev.current = value
    setValue(next)
  }

  useEffect(() => {
    setShowPrev(refPrev.current)
  }, [value])

  return (
    <section className="space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">1.4 useRef</h2>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={onChange}
          ref={refFocus}
          className="border border-black bg-white px-2 py-1 text-sm dark:border-white dark:bg-black dark:text-white"
          placeholder="ввод"
        />
        <button
          type="button"
          onClick={focusInput}
          className="border border-black bg-white px-2 py-1 text-sm dark:border-white dark:bg-black dark:text-white"
        >
          Фокус
        </button>
      </div>
      <p className="text-sm">Предыдущее: {showPrev}</p>
    </section>
  )
}

export default UseRefPrevInput
