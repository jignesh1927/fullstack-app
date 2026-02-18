import { useState, useEffect } from "react";

function Home({ setPage, setProfileId })
 {
  const [postContent, setPostContent] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  // Fetch all posts
  const fetchPosts = async () => {
    const res = await fetch("http://localhost:5000/api/posts/all");
    const data = await res.json();
    setPosts(data);
  };

  // Create new post
  const createPost = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login");
      return;
    }

    await fetch("http://localhost:5000/api/posts/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ content: postContent })
    });

    setPostContent("");
    fetchPosts();
  };

  // 🔥 LIKE FUNCTION (This was missing or misplaced)
  const likePost = async (postId) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/posts/like/${postId}`, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    fetchPosts();
  };

  const addComment = async (postId, text) => {
  const token = localStorage.getItem("token");

  await fetch(`http://localhost:5000/api/posts/comment/${postId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ text })
  });

  fetchPosts();
};

const followUser = async (userId) => {
  const token = localStorage.getItem("token");

  await fetch(`http://localhost:5000/api/users/follow/${userId}`, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  fetchPosts();
};


  return (
    <div>
      <h2>JC Developer Feed</h2>

      <textarea
        placeholder="Write something..."
        value={postContent}
        onChange={(e) => setPostContent(e.target.value)}
      />
      <br />

      <button onClick={createPost}>Post</button>

      <hr />

      {posts.map((post) => (
  <div key={post._id} className="post">
    <h4 className="username"
  style={{ cursor: "pointer", color: "blue" }}
  onClick={() => {
    setProfileId(post.user._id);
    setPage("profile");
  }}
>
  {post.user.name}
</h4>


    <button className="secondary-btn" onClick={() => followUser(post.user._id)}>
  Follow / Unfollow
</button>

    <p>{post.content}</p>

    <button className="primary-btn" onClick={() => likePost(post._id)}>
      ❤️ Like ({post.likes.length})
    </button>

    <br />

    {/* Comments */}
    <div className="comment-box">
      <h5>Comments:</h5>

      {post.comments.map((comment, index) => (
        <div key={index}>
          <small>
            {comment.text} — {new Date(comment.createdAt).toLocaleString()}
          </small>
        </div>
      ))}

      <input
        placeholder="Write a comment..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addComment(post._id, e.target.value);
            e.target.value = "";
          }
        }}
      />
    </div>

    <hr />
  </div>
))}


      <button
        onClick={() => {
          localStorage.removeItem("token");
          setPage("login");
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
