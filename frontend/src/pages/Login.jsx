import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!login(username)) return;
    navigate("/cart");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto my-10 flex flex-col gap-3">
      <h2 className="text-xl font-bold">Login</h2>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter username"
        className="border px-3 py-2 rounded"
        required
      />
      <button type="submit" className="bg-black text-white py-2 rounded">
        Login
      </button>
    </form>
  );
}
