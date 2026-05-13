function TodoItem({ todo, index, deleteTodo }) {
  return (
    <li>
      {todo}
      <button onClick={() => deleteTodo(index)}>
        Supprimer
      </button>
    </li>
  )
}

export default TodoItem