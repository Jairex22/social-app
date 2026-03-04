import { useState } from "react";

export default function CreatePost({ addPost, user }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = () => {
    if (!content && !image) return;

    addPost({
      id: crypto.randomUUID(),
      author: user.username,
      content,
      likes: 0,
      comments: [],
      image: image ? URL.createObjectURL(image) : null, // guarda temporalmente la imagen
    });

    setContent("");
    setImage(null);
  };

  return (
    <div className="create-post">
      <textarea
        placeholder="¿Qué estás pensando?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        style={{ marginTop: "10px" }}
      />
      <button onClick={handleSubmit}>Publicar</button>
    </div>
  );
}