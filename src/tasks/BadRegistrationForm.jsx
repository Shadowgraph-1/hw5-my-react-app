import { useRef, useState } from 'react'

function BadRegistrationForm() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('')
  const [agree, setAgree] = useState(false)
  const [msg, setMsg] = useState('')

  const renders = useRef(0)
  renders.current += 1

  const fakeSend = async () => {
    await new Promise((r) => setTimeout(r, 400))
    if (email.includes('taken@')) {
      throw new Error('busy')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    const errors = []

    if (firstName.length < 2) errors.push('имя короткое')
    if (lastName.length < 2) errors.push('фамилия короткая')
    if (!email.includes('@')) errors.push('email странный')
    if (password.length < 6) errors.push('пароль маленький')
    if (password !== confirmPassword) errors.push('пароли разные')
    if (!role) errors.push('роль нужна')
    if (!agree) errors.push('галочку')

    if (errors.length) {
      setMsg(errors.join(', '))
      return
    }

    try {
      await fakeSend()
      alert('ок')
      setFirstName('')
      setLastName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setRole('')
      setAgree(false)
    } catch {
      alert('ошибка сервера')
    }
  }

  return (
    <section className="space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">2.1 форма через useState</h2>
      <p className="text-sm">рендеров: {renders.current}</p>

      <form className="max-w-md space-y-2" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm">
            имя{' '}
            <input
              className="ml-2 border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label className="text-sm">
            фамилия{' '}
            <input
              className="ml-2 border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label className="text-sm">
            email{' '}
            <input
              className="ml-2 border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label className="text-sm">
            пароль{' '}
            <input
              type="password"
              className="ml-2 border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label className="text-sm">
            ещё раз пароль{' '}
            <input
              type="password"
              className="ml-2 border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label className="text-sm">
            роль{' '}
            <select
              className="ml-2 border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">выбери</option>
              <option value="student">студент</option>
              <option value="teacher">преподаватель</option>
            </select>
          </label>
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            условия
          </label>
        </div>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
        <button
          type="submit"
          className="border border-black px-3 py-1 text-sm dark:border-white"
        >
          отправить
        </button>
      </form>
    </section>
  )
}

export default BadRegistrationForm
