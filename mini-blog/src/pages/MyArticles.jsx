import { useState } from 'react'

function MyArticles() {

  const [myArticles, setMyArticles] = useState([
    {
      id: 1,
      title: 'Mon article React'
    },
    {
      id: 2,
      title: 'Projet Full Stack Front'
    }
  ])

  const deleteArticle = (id) => {
    const updatedArticles = myArticles.filter(
      (article) => article.id !== id
    )

    setMyArticles(updatedArticles)
  }

  const editArticle = (title) => {
    alert(`Modification de : ${title}`)
  }

  return (
    <div>

      <h1>Mes articles</h1>

      {myArticles.map((article) => (
        <div key={article.id}>

          <h3>{article.title}</h3>

          <button onClick={() => editArticle(article.title)}>
            Modifier
          </button>

          <button onClick={() => deleteArticle(article.id)}>
            Supprimer
          </button>

          <hr />

        </div>
      ))}

    </div>
  )
}

export default MyArticles