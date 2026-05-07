import { zodResolver } from '@hookform/resolvers/zod'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { schema } from './registrationSchema'

async function fakeApi(data) {
  await new Promise((r) => setTimeout(r, 400))
  if (data.email.includes('taken@')) {
    throw new Error('taken')
  }
}

function GoodRegistrationForm() {
  const renders = useRef(0)
  renders.current += 1

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: '',
      agree: false,
    },
  })

  const onSubmit = async (data) => {
    try {
      await fakeApi(data)
      reset()
    } catch {
      setError('email', { message: 'Этот email уже занят' })
    }
  }

  return (
    <section className="space-y-3 border border-black bg-white p-4 text-black dark:border-white dark:bg-black dark:text-white">
      <h2 className="font-semibold">2.2 react-hook-form + zod</h2>
      <p className="text-sm">рендеров: {renders.current}</p>

      <form
        className="max-w-md space-y-3"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div>
          <label htmlFor="gf-first" className="text-sm">
            имя
          </label>
          <input
            id="gf-first"
            className="mt-1 w-full border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
            aria-invalid={!!errors.firstName}
            aria-describedby="gf-first-err"
            {...register('firstName')}
          />
          {errors.firstName && (
            <span id="gf-first-err" className="text-sm text-red-600" role="alert">
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="gf-last" className="text-sm">
            фамилия
          </label>
          <input
            id="gf-last"
            className="mt-1 w-full border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
            aria-invalid={!!errors.lastName}
            aria-describedby="gf-last-err"
            {...register('lastName')}
          />
          {errors.lastName && (
            <span id="gf-last-err" className="text-sm text-red-600" role="alert">
              {errors.lastName.message}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="gf-email" className="text-sm">
            email
          </label>
          <input
            id="gf-email"
            type="email"
            className="mt-1 w-full border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
            aria-invalid={!!errors.email}
            aria-describedby="gf-email-err"
            {...register('email')}
          />
          {errors.email && (
            <span id="gf-email-err" className="text-sm text-red-600" role="alert">
              {errors.email.message}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="gf-pass" className="text-sm">
            пароль
          </label>
          <input
            id="gf-pass"
            type="password"
            className="mt-1 w-full border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
            aria-invalid={!!errors.password}
            aria-describedby="gf-pass-err"
            {...register('password')}
          />
          {errors.password && (
            <span id="gf-pass-err" className="text-sm text-red-600" role="alert">
              {errors.password.message}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="gf-pass2" className="text-sm">
            пароль ещё раз
          </label>
          <input
            id="gf-pass2"
            type="password"
            className="mt-1 w-full border border-black px-2 py-1 dark:border-white dark:bg-black dark:text-white"
            aria-invalid={!!errors.confirmPassword}
            aria-describedby="gf-pass2-err"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <span id="gf-pass2-err" className="text-sm text-red-600" role="alert">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="gf-role" className="text-sm">
            роль
          </label>
          <select
            id="gf-role"
            className="mt-1 w-full border border-black bg-white px-2 py-1 dark:border-white dark:bg-black dark:text-white"
            aria-invalid={!!errors.role}
            aria-describedby="gf-role-err"
            {...register('role')}
          >
            <option value="">выбери</option>
            <option value="student">студент</option>
            <option value="teacher">преподаватель</option>
          </select>
          {errors.role && (
            <span id="gf-role-err" className="text-sm text-red-600" role="alert">
              {errors.role.message}
            </span>
          )}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              aria-invalid={!!errors.agree}
              aria-describedby="gf-agree-err"
              {...register('agree')}
            />
            условия
          </label>
          {errors.agree && (
            <span id="gf-agree-err" className="text-sm text-red-600" role="alert">
              {errors.agree.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="border border-black px-3 py-1 text-sm disabled:opacity-50 dark:border-white"
        >
          {isSubmitting ? 'Отправляем...' : 'Зарегистрироваться'}
        </button>
      </form>
    </section>
  )
}

export default GoodRegistrationForm
