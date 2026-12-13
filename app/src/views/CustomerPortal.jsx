import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/CustomerPortal.css";

function CustomerPortal({ onGenerateToken, queue = [] }) {
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [service, setService] = useState("General");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const services = [
    { value: "General", label: "General service", icon: "🧾" },
    { value: "Account", label: "Account services", icon: "💳" },
    { value: "Enquiry", label: "Information & enquiries", icon: "💬" },
    { value: "Customer Support", label: "Customer support", icon: "🤝" },
  ];
  const waitingCount = queue.filter((token) => token.status === "Waiting").length;
  const currentServing = queue.find((token) => token.status === "Serving");
  const currentNumber = currentServing
    ? currentServing.tokenNumber || currentServing.token || currentServing.id
    : null;

  const handleGenerateToken = async (event) => {
    event.preventDefault();

    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (typeof onGenerateToken !== "function") {
      setError("Queue service is not connected.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const newToken = await onGenerateToken({
        customerName: customerName.trim(),
        service,
      });

      if (!newToken || !newToken.id) {
        throw new Error("Token generation failed.");
      }

      navigate(`/customer/token/${newToken.id}`);
    } catch (err) {
      setError(err.message || "Unable to generate token.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-portal">
      <header className="customer-topbar">
        <Link className="customer-brand" to="/" aria-label="QueueFlow home">
          <span className="customer-brand-icon">Q</span>
          <span>Queue<span>Flow</span></span>
        </Link>
        <Link className="admin-link" to="/admin/login">Staff sign in <span aria-hidden="true">↗</span></Link>
      </header>

      <main className="customer-layout">
        <section className="customer-intro">
          <div className="customer-eyebrow"><span /> SIMPLE. QUICK. ONLINE.</div>
          <h1>Your time matters.<br /><span>Skip the line.</span></h1>
          <p className="customer-intro-copy">
            Join the queue from wherever you are. Create a token and keep an eye
            on your place without waiting at the counter.
          </p>

          <div className="queue-live-card">
            <div className="queue-live-icon">◷</div>
            <div>
              <span className="queue-live-label">LIVE QUEUE</span>
              <p>
                {currentNumber
                  ? `Now serving token #${currentNumber}`
                  : "The counter is ready for its next customer"}
              </p>
            </div>
            <div className="queue-waiting-count">
              <strong>{waitingCount}</strong>
              <span>waiting</span>
            </div>
          </div>

          <div className="customer-benefits">
            <div><span>01</span><p><strong>Choose a service</strong>Tell us what you need</p></div>
            <div><span>02</span><p><strong>Get your token</strong>It only takes a moment</p></div>
            <div><span>03</span><p><strong>Track your turn</strong>Know when it’s your time</p></div>
          </div>
        </section>

        <section className="customer-card" aria-labelledby="customer-form-title">
          <div className="customer-card-heading">
            <div className="customer-icon">🎟️</div>
            <span className="form-step">GET STARTED</span>
            <h2 id="customer-form-title">Get your queue token</h2>
            <p>Enter your details and we’ll save your place.</p>
          </div>

          <form onSubmit={handleGenerateToken}>
            <label htmlFor="customer-name">Your name</label>
            <input
              id="customer-name"
              type="text"
              placeholder="e.g. Alex Morgan"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              autoComplete="name"
              maxLength={80}
              required
            />

            <label htmlFor="customer-service">What can we help you with?</label>
            <select
              id="customer-service"
              value={service}
              onChange={(event) => setService(event.target.value)}
            >
              {services.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.icon}  {item.label}
                </option>
              ))}
            </select>

            {error && <p className="error-message" role="alert">{error}</p>}

            <button type="submit" className="customer-submit" disabled={loading}>
              {loading ? "Creating your token…" : "Join the queue"}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="customer-note">
            <span aria-hidden="true">🔒</span>
            Your information is only used to manage your visit.
          </div>
        </section>
      </main>

      <footer className="customer-footer">
        <span>© 2026 QueueFlow</span>
        <span>Thoughtful service starts here.</span>
      </footer>
    </div>
  );
}

export default CustomerPortal;
