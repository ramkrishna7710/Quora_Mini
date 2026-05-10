import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  // Fetch all posts
  useEffect(() => {
    fetch("http://localhost:8080/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Delete post
  const deletePost = async (id) => {
    try {
      await fetch(`http://localhost:8080/posts/${id}`, {
        method: "DELETE",
      });

      // remove deleted post from UI
      setPosts(posts.filter((post) => post.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "brown" }}>Quora</h1>

      <a href="/create">
        <button>Create New Post</button>
      </a>

      <br />
      <br />

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "15px",
          }}
        >
          <h3>@ {post.username}</h3>
          <h4>{post.content}</h4>
          <Link to={`/posts/${post.id}`}>
            <button>See in Detail</button>
          </Link>
          &nbsp;
          <Link to={`/posts/${post.id}/edit`}>
            <button>Edit</button>
          </Link>
          &nbsp;
          <button onClick={() => deletePost(post.id)}>Delete Post</button>
        </div>
      ))}
    </div>
  );
}

export default Home;
