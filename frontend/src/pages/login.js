import axios from "axios";
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const backendUrl = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    axios.post(`${backendUrl}/api/login`, { email, password })
      .then(res => {
        login(res.data); // { token, role, name }
        window.location.href = "/admin/add-shop";
      })
      .catch(() => setMsg("Invalid credentials"));
  };

  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <h2>Admin Login</h2>
      {msg && <p style={{ color: "red" }}>{msg}</p>}

      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button>Login</button>
      </form>
    </div>
  );
};

export default Login;
