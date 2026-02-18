import { useEffect, useState } from "react";

function Profile({ userId, setPage }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  // Fetch user info
  useEffect(() => {
    fetch(`http://localhost:5000/api/users/profile/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));

    fetch(`http://localhost:5000/api/users/profile/${userId}/posts`)
      .then(res => res.json())
      .then(data => setPosts(data));

  }, [userId]);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="profile">

      <h2>{user.name}</h2>
      <p>Followers: {user.followers.length}</p>
      <p>Following: {user.following.length}</p>

      <button
        className="secondary-btn"
        onClick={() => setPage("home")}
      >
        Back to Home
      </button>

      <hr />

      <h3>User Posts</h3>

      {posts.length === 0 && <p>No posts yet.</p>}

      {posts.map((post) => (
        <div key={post._id} className="post">
          <p>{post.content}</p>

          <p>❤️ {post.likes.length} Likes</p>

          <div className="comment-box">
            <strong>Comments:</strong>

            {post.comments.length === 0 && (
              <p>No comments</p>
            )}

            {post.comments.map((comment, index) => (
              <div key={index}>
                <small>
                  {comment.user?.name}: {comment.text}
                </small>
              </div>
            ))}
          </div>
        </div>
      ))}

    </div>
  );
}

export default Profile;
