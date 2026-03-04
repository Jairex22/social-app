import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 20px",
        background: "#111",
        color: "white",
      }}
    >
      <div>
        <Link to="/feed" style={{ color: "white", textDecoration: "none" }}>
          🚀 SocialApp
        </Link>
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {user ? (
          <>
            <Link to="/profile" style={{ color: "white" }}>
              👤 {user.username}
            </Link>

            <button
              onClick={handleLogout}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/" style={{ color: "white" }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}