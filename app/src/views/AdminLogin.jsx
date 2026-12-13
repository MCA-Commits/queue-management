import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import "../styles/AdminLogin.css";

function AdminLogin() {
  const {
    configError,
    configured,
    isAdmin,
    loading,
    localAdminEnabled,
    sessionError,
    signIn,
    signInLocalAdmin,
    user,
  } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) {
    return <main className="auth-loading" aria-live="polite">Checking your sign-in…</main>;
  }

  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (localAdminEnabled) {
        signInLocalAdmin(username.trim(), password);
      } else {
        await signIn(username.trim(), password);
      }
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
        <Link className="auth-customer-link" to="/customer/login">Customer sign in <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="auth-card" aria-labelledby="admin-login-title">
        <div className="auth-icon" aria-hidden="true">🔐</div>
        <span className="auth-eyebrow">STAFF ACCESS</span>
        <h1 id="admin-login-title">Admin sign in</h1>
        <p className="auth-description">Sign in to manage your queue.</p>

        {user && !isAdmin && (
          <div className="auth-access-denied" role="alert">
            This signed-in account does not have admin access.
          </div>
        )}

        {!configured && !localAdminEnabled && (
          <div className="auth-setup-notice" role="status">
            Admin sign-in isn’t configured yet. {configError}
          </div>
        )}

        {sessionError && <p className="auth-error" role="alert">{sessionError}</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}

        {(configured || localAdminEnabled) && (
          <form onSubmit={handleSubmit}>
            <label htmlFor="admin-username">
              {localAdminEnabled ? "Username" : "Email address"}
            </label>
            <input
              id="admin-username"
              type={localAdminEnabled ? "text" : "email"}
              autoComplete="username"
              placeholder={localAdminEnabled ? "admin" : "name@company.com"}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />

            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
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
          {localAdminEnabled
            ? "Local development credentials: admin / 12345678. This login only works on the development server."
            : "Admin access is managed through Supabase Authentication."}
        </p>
      </section>

      <footer className="auth-footer">© 2026 QueueFlow · Queue Management System</footer>
    </main>
  );
}

export default AdminLogin;
