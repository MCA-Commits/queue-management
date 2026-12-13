import { Link } from "react-router-dom";
import "../styles/AccessHome.css";

function AccessHome() {
  return (
    <main className="access-home">
      <header className="access-header">
        <Link className="access-brand" to="/" aria-label="QueueFlow home">
          <span className="access-brand-icon">Q</span>
          <span>Queue<span>Flow</span></span>
        </Link>
        <span className="access-header-note">Queue management, made simple</span>
      </header>

      <section className="access-content" aria-labelledby="access-title">
        <span className="access-eyebrow">WELCOME TO QUEUEFLOW</span>
        <h1 id="access-title">How would you like to continue?</h1>
        <p className="access-subtitle">
          Customers sign in to join the queue. Staff can open the admin
          dashboard directly without signing in.
        </p>

        <div className="access-options">
          <article className="access-card access-card-customer">
            <div className="access-card-icon" aria-hidden="true">🎟️</div>
            <span className="access-card-label">FOR CUSTOMERS</span>
            <h2>Join the queue</h2>
            <p>Sign in, get a token for your visit, and keep track of your place.</p>
            <Link className="access-card-action" to="/customer">
              Customer sign in <span aria-hidden="true">→</span>
            </Link>
            <span className="access-card-footnote">Account required</span>
          </article>

          <article className="access-card access-card-admin">
            <div className="access-card-icon" aria-hidden="true">📊</div>
            <span className="access-card-label">FOR STAFF</span>
            <h2>Admin dashboard</h2>
            <p>Monitor and manage the queue directly from the dashboard.</p>
            <Link className="access-card-action" to="/admin">
              Continue to admin <span aria-hidden="true">→</span>
            </Link>
            <span className="access-card-footnote">No sign-in required</span>
          </article>
        </div>
      </section>

      <footer className="access-footer">© 2026 QueueFlow · Queue Management System</footer>
    </main>
  );
}

export default AccessHome;
