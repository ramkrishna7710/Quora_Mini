// EditPost.jsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditPost() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [post, setPost] = useState({
    username: "",
    content: "",
  });

  // Fetch existing post
  useEffect(() => {
    fetch(`http://localhost:8080/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // Handle textarea change
  const handleChange = (e) => {
    setPost({
      ...post,
      content: e.target.value,
    });
  };

  // Submit updated post
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(`http://localhost:8080/posts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: post.content,
        }),
      });

      // redirect to home
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit your Post</h2>

      <p>
        <strong>Post id:</strong> {post.id}
      </p>

      <p>
        <strong>Post username:</strong> {post.username}
      </p>

      <form onSubmit={handleSubmit}>
        <textarea
          rows="10"
          cols="35"
          value={post.content}
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">Edit Post</button>
      </form>
    </div>
  );
}

export default EditPost;
