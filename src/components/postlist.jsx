export default function PostList({ posts }) {
  return (
    <>
      {posts.map((post) => (
        <div className="post-card" key={post.postId}>
          <h3>{post.description}</h3>

          <p>
            Explore thoughts, ideas and stories shared by the community.
          </p>

          <div className="author">
            ✍ {post.user}
          </div>
        </div>
      ))}
    </>
  );
}