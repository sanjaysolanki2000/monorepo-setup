import './App.css'
import { formateCurrency } from 'utils'

function App() {
  const amount = 10000;

  return (
    <section id="center">
      <h1>{formateCurrency(amount)}</h1>
    </section>
  )
}

export default App
