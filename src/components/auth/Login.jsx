import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from '../../store/auth-context';
import './Login.css';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authCtx.login(email, password);

      if (result.success) {
        if (!result.profileComplete) {
          navigate("/profile/incomplete");
        } else {
          navigate("/dashboard");
        }
      } else if (result.requiresVerification) {
        setError("Please verify your email address before logging in. Check your inbox for the verification link.");
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("An unexpected error occurred");
    }

    setLoading(false);
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="links">
          <a href="/forgot-password">Forgot password?</a>
          <a href="/signup">Don't have an account? Sign up</a>
        </div>
      </div>
    </div>
  );
}

export default Login;