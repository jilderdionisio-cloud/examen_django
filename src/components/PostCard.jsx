function PostCard({ post }) {
  return (
    <article className="post-card">
      <span className="post-card__meta">Usuario {post.userId}</span>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </article>
  )
}

export default PostCard
