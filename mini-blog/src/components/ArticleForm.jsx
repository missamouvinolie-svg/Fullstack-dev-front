import { useState } from 'react'

function ArticleForm() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    alert(`Article créé : ${title}`)

    setTitle('')
    setContent('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre de l'article"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Contenu de l'article"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <button type="submit">
        Publier
      </button>
    </form>
  )
}

export default ArticleForm