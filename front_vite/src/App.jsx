import './App.css'
import { Header } from './components/ui/Header'
import { TarefaForm } from './components/tarefaForm/'

function App() {
  return (
    <div className='container'>
      <Header />

      <main>
        <TarefaForm/>
      </main>
    </div>
  )
}

export default App
