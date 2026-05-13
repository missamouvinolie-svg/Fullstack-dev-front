import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {

  const [todos, setTodos] = useState([
    'Apprendre React',
    'Créer une Todo List'
  ])

  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo])
  }

  const deleteTodo = (indexToDelete) => {
    const updatedTodos = todos.filter((todo, index) => index !== indexToDelete)
    setTodos(updatedTodos)
  }

  return (
    <div>
      <h1>Todo List</h1>

      <TodoForm addTodo={addTodo} />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
      />
    </div>
  )
}

export default App