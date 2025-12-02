import { useState } from 'react'

import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main className='min-h-screen bg-yellow flex justify-center items-center'>
        <Card />
      </main>
    </>
  )
}

export default App
