import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost() {

    const [username, setUsername] = useState("");
    const [content, setContent] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newPost = {
            username,
            content,
        };

        try {

            await fetch("http://localhost:8080/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newPost),
            });

            // redirect to home page
            navigate("/");

        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Create New Post</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <br />
                <br />

                <textarea
                    placeholder="write your post"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>

                <br />
                <br />

                <button type="submit">
                    Submit Post
                </button>

            </form>

        </div>
    );
}

export default NewPost;