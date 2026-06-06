import PostCard from '../components/PostCard'
import usePosts from '../hooks/usePosts'

function Home() {
  const { posts, loading, error } = usePosts()

  return (
    <section className="page">
      <div className="page__header">
        <h1>Posts</h1>
        <p>Listado de publicaciones obtenidas desde JSONPlaceholder.</p>
      </div>

      {loading && <p className="status-message">Cargando posts...</p>}
      {error && <p className="status-message status-message--error">{error}</p>}

      {!loading && !error && (
        <div className="posts-grid">
          {posts.slice(0, 12).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
