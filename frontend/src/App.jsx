import { useEffect, useState } from 'react'
import './App.css'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchTodos = async () => {
    const res = await fetch(`${API_BASE}/api/todos`)
    const data = await res.json()
    setTodos(data)
  }

  useEffect(() => {
    fetchTodos().finally(() => setLoading(false))
  }, [])

  const addTodo = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    await fetch(`${API_BASE}/api/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })

    setTitle('')
    await fetchTodos()
  }

  const toggleTodo = async (id) => {
    await fetch(`${API_BASE}/api/todos/${id}/toggle`, { method: 'PATCH' })
    await fetchTodos()
  }

  return (
    <main className="container">
      <h1>Shared React + MySQL Todo</h1>

      <form onSubmit={addTodo} className="row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="할 일을 입력하세요"
        />
        <button type="submit">추가</button>
      </form>

      {loading ? (
        <p>로딩 중...</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={!!todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className={todo.done ? 'done' : ''}>{todo.title}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
