import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return <h2>No autenticado</h2>;

  return (
    <div>
      <h2>Perfil</h2>
      <p>Usuario: {user.username}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}