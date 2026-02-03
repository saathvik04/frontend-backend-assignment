import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Dashboard</h2>
      <p>No tasks found</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

