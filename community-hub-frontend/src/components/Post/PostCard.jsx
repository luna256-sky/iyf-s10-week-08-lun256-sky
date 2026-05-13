function PostCard({ post, deletePost, toggleLike }) {
  return (
    <div>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>
        {post.author} | {post.date}
      </small>

      <div>
        <button onClick={() => toggleLike(post.id)}>
          👍 Like ({post.likes})
        </button>

        <button onClick={() => deletePost(post.id)}>
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;