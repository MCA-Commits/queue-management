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
          Choose the right space for you. Customers can join the queue without
          an account; staff sign in to manage it.
        </p>

        <div className="access-options">
          <article className="access-card access-card-customer">
            <div className="access-card-icon" aria-hidden="true">🎟️</div>
            <span className="access-card-label">FOR CUSTOMERS</span>
            <h2>Join the queue</h2>
            <p>Get a token for your visit and keep track of your place in line.</p>
            <Link className="access-card-action" to="/customer">
              Get a customer token <span aria-hidden="true">→</span>
            </Link>
            <span className="access-card-footnote">No account needed</span>
          </article>

          <article className="access-card access-card-admin">
            <div className="access-card-icon" aria-hidden="true">🔐</div>
            <span className="access-card-label">FOR STAFF</span>
            <h2>Admin sign in</h2>
            <p>Sign in with your staff account to monitor and manage the queue.</p>
            <Link className="access-card-action" to="/admin/login">
              Continue to admin <span aria-hidden="true">→</span>
            </Link>
            <span className="access-card-footnote">Staff account required</span>
          </article>
        </div>
      </section>

      <footer className="access-footer">© 2026 QueueFlow · Queue Management System</footer>
    </main>
  );
}

export default AccessHome;
