import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import "../styles/AdminLogin.css";

function CustomerLogin() {
  const { configError, configured, loading, sessionError, signIn, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) {
    return <main className="auth-loading" aria-live="polite">Checking your sign-in…</main>;
  }

  if (user) {
    return <Navigate to="/customer" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signIn(email.trim(), password);
    } catch (signInError) {
      setError(signInError.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="admin-auth-page">
      <header className="auth-topbar">
        <Link className="auth-brand" to="/" aria-label="QueueFlow home">
          <span className="auth-brand-icon">Q</span>
          <span>Queue<span>Flow</span></span>
        </Link>
        <Link className="auth-customer-link" to="/admin">Admin dashboard <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="auth-card" aria-labelledby="customer-login-title">
        <div className="auth-icon" aria-hidden="true">🎟️</div>
        <span className="auth-eyebrow">CUSTOMER ACCESS</span>
        <h1 id="customer-login-title">Welcome</h1>
        <p className="auth-description">Sign in to join the queue and track your token.</p>

        {!configured && (
          <div className="auth-setup-notice" role="status">
            Customer sign-in isn’t configured yet. {configError}
          </div>
        )}

        {sessionError && <p className="auth-error" role="alert">{sessionError}</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}

        {configured && (
          <form onSubmit={handleSubmit}>
            <label htmlFor="customer-email">Email address</label>
            <input
              id="customer-email"
              type="email"
              autoComplete="username"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="customer-password">Password</label>
            <input
              id="customer-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <button type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
              {!submitting && <span aria-hidden="true">→</span>}
            </button>
          </form>
        )}

        <p className="auth-security-note">
          Customer sign-in uses Supabase Authentication.
        </p>
      </section>

      <footer className="auth-footer">© 2026 QueueFlow · Queue Management System</footer>
    </main>
  );
}

export default CustomerLogin;
