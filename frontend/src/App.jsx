import { useState } from 'react'
import './index.css'

function App() {
  const [input, setInput] = useState('["A->B", "A->C", "B->D"]')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setInput(e.target.value.replace(/→/g, '->'))
  }

  async function handleSubmit() {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      let parsed
      try {
        parsed = JSON.parse(input)
      } catch {
        parsed = input.replace(/[\[\]"]/g, '').split(',').map(s => s.trim()).filter(Boolean)
      }

      let res = await fetch('https://bajaj-full-stack-1z23.onrender.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: parsed })
      })

      if (!res.ok) throw new Error('Server error: ' + res.status)
      setResult(await res.json())
    } catch (err) {
      setError(err.message)
    }
    setLoading(false)
  }

  return (
    <div className="app">
      <h1>Graph Hierarchy Analyzer</h1>
      <div className="card">
        <label>Enter edges (JSON array format):</label>
        <textarea value={input} onChange={handleChange} rows={5} placeholder='["A->B", "B->C"]' />
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Processing...' : 'Submit'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="card result">
          <h2>Result</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default App
