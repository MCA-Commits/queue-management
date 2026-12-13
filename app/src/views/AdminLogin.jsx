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
    sessionError,
    signIn,
    signOut,
    user,
  } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [signOutError, setSignOutError] = useState("");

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
      await signIn(email.trim(), password);
    } catch (signInError) {
      setError(signInError.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setSignOutError("");
    try {
      await signOut();
    } catch (signOutFailure) {
      setSignOutError(signOutFailure.message || "Unable to sign out. Please try again.");
    }
  };

  return (
    <main className="admin-auth-page">
      <header className="auth-topbar">
        <Link className="auth-brand" to="/customer" aria-label="QueueFlow customer portal">
          <span className="auth-brand-icon">Q</span>
          <span>Queue<span>Flow</span></span>
        </Link>
        <Link className="auth-customer-link" to="/customer">Customer portal <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="auth-card" aria-labelledby="admin-login-title">
        <div className="auth-icon" aria-hidden="true">🔐</div>
        <span className="auth-eyebrow">STAFF ACCESS</span>
        <h1 id="admin-login-title">Welcome back</h1>
        <p className="auth-description">Sign in to securely manage your queue.</p>

        {user && !isAdmin && (
          <div className="auth-access-denied" role="alert">
            This account is signed in, but it does not have the admin role. Ask your project administrator to grant staff access, then sign out and try again.
            <button type="button" onClick={handleSignOut}>Sign out</button>
          </div>
        )}

        {!configured && (
          <div className="auth-setup-notice" role="status">
            Admin sign-in isn’t configured yet. {configError}
          </div>
        )}

        {sessionError && <p className="auth-error" role="alert">{sessionError}</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        {signOutError && <p className="auth-error" role="alert">{signOutError}</p>}

        {configured && !user && (
          <form onSubmit={handleSubmit}>
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              placeholder="name@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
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
              {submitting ? "Signing in…" : "Sign in to admin"}
              {!submitting && <span aria-hidden="true">→</span>}
            </button>
          </form>
        )}

        <p className="auth-security-note">
          Admin access is managed through Supabase Authentication.
        </p>
      </section>

      <footer className="auth-footer">© 2026 QueueFlow · Queue Management System</footer>
    </main>
  );
}

export default AdminLogin;
