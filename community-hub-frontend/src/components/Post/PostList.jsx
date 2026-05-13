import PostCard from "./PostCard";

function PostList({ posts, deletePost, toggleLike }) {
  return (
    <div>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          deletePost={deletePost}
          toggleLike={toggleLike}
        />
      ))}
    </div>
  );
}

export default PostList;