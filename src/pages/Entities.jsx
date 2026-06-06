import usePosts from '../hooks/usePosts'

function Entities() {
  const { posts, loading, error } = usePosts()

  const entities = posts.reduce((users, post) => {
    const currentUser = users.find((user) => user.id === post.userId)

    if (currentUser) {
      currentUser.totalPosts += 1
      return users
    }

    return [...users, { id: post.userId, totalPosts: 1 }]
  }, [])

  return (
    <section className="page">
      <div className="page__header">
        <h1>Entidades</h1>
        <p>Resumen de usuarios y cantidad de publicaciones.</p>
      </div>

      {loading && <p className="status-message">Cargando entidades...</p>}
      {error && <p className="status-message status-message--error">{error}</p>}

      {!loading && !error && (
        <div className="entities-list">
          {entities.map((entity) => (
            <article className="entity-row" key={entity.id}>
              <div>
                <h2>Usuario {entity.id}</h2>
                <p>ID de entidad: {entity.id}</p>
              </div>
              <strong>{entity.totalPosts} posts</strong>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Entities
