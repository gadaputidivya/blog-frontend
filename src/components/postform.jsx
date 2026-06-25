import { useState } from "react";
import { createPost } from "../api/postapi";

export default function PostForm({ onPostAdded }) {
  const [user, setUser] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newPost = {
      user,
      description,
      likes: 0,
      comments: []
    };

    try {
      await createPost(newPost);

      setUser("");
      setDescription("");

      onPostAdded();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Write your post..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Post
        </button>
      </form>
    </div>
  );
}