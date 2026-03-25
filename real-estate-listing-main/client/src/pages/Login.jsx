import { useState } from "react";
import PageWrapper from "../components/PageWrapper";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    res.ok ? alert("Login successful") : alert(data.message);
  };

  return (
    <PageWrapper>
      <div className="auth-page">
        <div className="auth-left">
          <h1>Welcome Back</h1>
          <p>Login to access your saved properties</p>
        </div>

        <div className="auth-right">
          <h2>LOGIN</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>LOGIN</button>
        </div>
      </div>
    </PageWrapper>
  );
}
