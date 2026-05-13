function ArticleCard({ article }) {
  return (
    <div>

      <h2>{article.title}</h2>

      <p>{article.content}</p>

      <button>
        Lire plus
      </button>

      <hr />

    </div>
  )
}

export default ArticleCard