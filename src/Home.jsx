import "./App.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/blogs"
      );

      const data = await response.json();
      setBlogs(data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    window.location.reload();
  };

  const handlePublish = async () => {
    if (!isLoggedIn) {
      alert("Please Login First!");
      return;
    }

    if (!author || !title || !content) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:8080/api/blogs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            author,
            title,
            content,
          }),
        }
      );

      if (response.ok) {
        alert("Blog Published Successfully!");

        setAuthor("");
        setTitle("");
        setContent("");

        fetchBlogs();
      } else {
        alert("Failed to publish blog");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="App">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">BlogSphere</h2>

        <ul className="nav-links">
          <li
            onClick={() =>
              document
                .getElementById("home")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Home
          </li>

          <li
            onClick={() =>
              document
                .getElementById("articles")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Articles
          </li>

          <li
            onClick={() =>
              document
                .getElementById("about")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            About
          </li>

          <li
            onClick={() =>
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact
          </li>
        </ul>

        {isLoggedIn ? (
          <div className="user-section">
            <span className="welcome-user">
              👋 Welcome, {user?.name}
            </span>

            <button
              className="login-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="auth-buttons">
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/signup" className="signup-btn">
              Sign Up
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">

          <span className="tag">
            ✦ Write. Share. Inspire.
          </span>

          <h1>
            Share Your <span>Ideas</span>
            <br />
            With The World
          </h1>

          <p>
            A modern blogging platform to write,
            share and connect with readers around
            the world.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() =>
                document
                  .getElementById("create-blog")
                  .scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              Start Writing
            </button>

            <button
              className="secondary-btn"
              onClick={() =>
                document
                  .getElementById("articles")
                  .scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              Explore Blogs
            </button>

          </div>

        </div>
      </section>

      {/* Create Blog */}
      <section
        id="create-blog"
        className="create-blog glass"
      >
        <h2>Create New Blog</h2>

        <input
          type="text"
          placeholder="Your Name"
          value={author}
          onChange={(e) =>
            setAuthor(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <textarea
          placeholder="Write your blog content here..."
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
        />

        <button
          className="publish-btn"
          onClick={handlePublish}
        >
          Publish Blog
        </button>
      </section>

      {/* Articles */}
      <section
        id="articles"
        className="articles"
      >
        <h2>Latest Articles</h2>

        <div className="cards">

          {blogs.length === 0 ? (
            <p>No blogs published yet.</p>
          ) : (
            blogs.map((blog) => (
              <div
                className="card glass"
                key={blog.id}
              >
                <h3>{blog.title}</h3>

                <p>{blog.content}</p>

                <span>
                  By {blog.author}
                </span>
              </div>
            ))
          )}

        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="about glass"
      >
        <h2>About BlogSphere</h2>

        <p>
          BlogSphere is a modern blogging
          platform where writers, creators,
          developers, and storytellers can
          share their thoughts with the world.
          Publish articles, discover new ideas,
          and connect with readers globally.
        </p>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="footer glass"
      >
        <h2>BlogSphere</h2>

        <p>
          A modern platform for sharing
          stories, ideas and experiences.
        </p>

        <p className="footer-email">
          contact@blogsphere.com
        </p>

        <div className="copyright">
          © 2026 BlogSphere.
          All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default Home;