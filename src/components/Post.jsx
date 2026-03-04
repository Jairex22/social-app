import { useState } from "react";

export default function Post({ post, updatePost }) {
  const [comment, setComment] = useState("");

  const handleLike = () => updatePost({ ...post, likes: post.likes + 1 });
  const handleComment = () => {
    if (!comment) return;
    updatePost({ ...post, comments: [...post.comments, comment] });
    setComment("");
  };

  return (
    <div className="post">
      <h4>@{post.author}</h4>
      <p>{post.content}</p>
      {post.image && <img src={post.image} alt="post" />}
      <button onClick={handleLike}>❤️ {post.likes}</button>
      <div>
        <input
          type="text"
          placeholder="Comentar..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={handleComment}>Enviar</button>
      </div>
      <div className="comments">
        {post.comments.map((c, i) => (
          <p key={i}>💬 {c}</p>
        ))}
      </div>
    </div>
  );
}