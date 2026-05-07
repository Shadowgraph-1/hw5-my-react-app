import BadRegistrationForm from '../tasks/BadRegistrationForm'
import GoodRegistrationForm from '../tasks/GoodRegistrationForm'
import HookCombo from '../tasks/HookCombo'
import ReactMemoDemo from '../tasks/ReactMemoDemo'
import UseCallbackCounter from '../tasks/UseCallbackCounter'
import UseContextTheme from '../tasks/UseContextTheme'
import UseMemoNumbers from '../tasks/UseMemoNumbers'
import UseReducerTodos from '../tasks/UseReducerTodos'
import UseRefPrevInput from '../tasks/UseRefPrevInput'

function Home() {
  return (
    <div className="app min-h-full bg-white text-black dark:bg-black dark:text-white">
      <UseContextTheme />

      <main className="mx-auto max-w-2xl space-y-8 px-4 py-6">
        <section className="space-y-4">
          <UseCallbackCounter />
          <UseMemoNumbers />
          <UseRefPrevInput />
          <UseReducerTodos />
          <ReactMemoDemo />
          <HookCombo />
        </section>

        <section className="space-y-4 border-t border-black pt-6 dark:border-white">
          <h2 className="text-lg font-bold">Формы</h2>
          <BadRegistrationForm />
          <GoodRegistrationForm />
        </section>
      </main>
    </div>
  )
}

export default Home
