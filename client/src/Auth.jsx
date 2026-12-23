import { useState } from "react";

export default function Auth({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAuth = async (type) => {
    try {
      setError("");

      // 🔒 SECURITY: basic validation
      if (!email || !password) {
        setError("Please enter both email and password");
        return;
      }

      const res = await fetch(`http://localhost:3000/auth/${type}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,     // ✅ FIX (was username before)
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Request failed");
        return;
      }

      localStorage.setItem("token", data.token);
      onLogin();

    } catch (err) {
      console.error("Auth error:", err);
      setError("Server error");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h2 className="auth-title">Trading Simulator</h2>
        <p className="auth-subtitle">Sign in or register to start trading</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <p className="password-hint">
          For registration: at least 6 characters with uppercase, lowercase, and a number.
        </p>

        <div className="auth-actions">
          <button className="btn-primary" onClick={() => handleAuth("login")}>
            Login
          </button>
          <button onClick={() => handleAuth("register")}>
            Register
          </button>
        </div>

        {error && <p className="auth-error">{error}</p>}
      </div>
    </div>
  );
}