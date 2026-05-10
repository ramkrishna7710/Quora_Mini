import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ShowPost() {
  const { id } = useParams();

  const [post, setPost] = useState(null);

  // Fetch single post
  useEffect(() => {
    fetch(`http://localhost:8080/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // Loading state
  if (!post) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Here is your post in detail</h2>

      <p>
        <strong>Post id:</strong> {post.id}
      </p>

      <div
        style={{
          border: "1px solid black",
          padding: "15px",
          marginTop: "10px",
        }}
      >
        <h3>username: @{post.username}</h3>

        <h4>content: {post.content}</h4>
      </div>

      <br />

      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}

export default ShowPost;
