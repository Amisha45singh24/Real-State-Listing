import { useState } from "react";
import PageWrapper from "../components/PageWrapper";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    res.ok ? alert("Registered successfully") : alert(data.message);
  };

  return (
    <PageWrapper>
      <div className="auth-page">
        <div className="auth-left">
          <h1>Join GharLelo</h1>
          <p>Create an account to explore verified homes</p>
        </div>

        <div className="auth-right">
          <h2>SIGN UP</h2>
          <input
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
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
          <button onClick={handleRegister}>Create Account</button>
        </div>
      </div>
    </PageWrapper>
  );
}
