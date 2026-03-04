import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import Sidebar from "../components/Sidebar";

export default function Feed() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5); // cantidad de posts visibles al inicio

  useEffect(() => {
    const saved = localStorage.getItem("posts");
    if (saved) setPosts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => setPosts([post, ...posts]);
  const updatePost = (updated) => setPosts(posts.map(p => p.id === updated.id ? updated : p));

  // Scroll infinito simulado
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        setVisibleCount((prev) => Math.min(prev + 5, posts.length));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [posts.length]);

  if (!user) return <h2 className="page-container">Debes iniciar sesión</h2>;

  return (
    <div className="main-layout">
      <div className="page-container">
        <CreatePost addPost={addPost} user={user} />
        {posts.slice(0, visibleCount).map(post => (
          <Post key={post.id} post={post} updatePost={updatePost} />
        ))}
      </div>
      <Sidebar />
    </div>
  );
}