import ArticleCard from '../components/ArticleCard'

function Home() {

  const articles = [
    {
      id: 1,
      title: 'Premier article',
      content: 'Bienvenue sur mon mini blog React'
    },
    {
      id: 2,
      title: 'Deuxième article',
      content: 'React Router fonctionne correctement'
    }
  ]

  return (
    <div>

      <h1>Page d'accueil</h1>

      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
        />
      ))}

    </div>
  )
}

export default Home