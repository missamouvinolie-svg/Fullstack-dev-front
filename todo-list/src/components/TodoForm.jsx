import { useState } from 'react'

function TodoForm({ addTodo }) {

  const [task, setTask] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    addTodo(task)

    setTask('')
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Ajouter une tâche"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        Ajouter
      </button>

    </form>
  )
}

export default TodoForm