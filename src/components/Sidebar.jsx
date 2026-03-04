import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useContext(AuthContext);
  return (
    <div className="sidebar">
      <h3>Perfil</h3>
      {user ? (
        <>
          <img src={`https://ui-avatars.com/api/?name=${user.username}`} alt="avatar" />
          <p>👤 {user.username}</p>
          <p>Posts: 0</p>
          <p>Likes: 0</p>
        </>
      ) : (
        <p>No hay usuario logueado</p>
      )}
    </div>
  );
}