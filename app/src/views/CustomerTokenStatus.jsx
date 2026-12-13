import { useParams, Link } from "react-router-dom";
import "../styles/CustomerPortal.css";

function CustomerTokenStatus({ queue = [] }) {
  const { tokenId } = useParams();

  const customerToken = queue.find(
    (item) => String(item.id) === String(tokenId),
  );

  if (!customerToken) {
    return (
      <div className="customer-portal customer-status-page">
        <header className="customer-topbar">
          <Link className="customer-brand" to="/" aria-label="QueueFlow home">
            <span className="customer-brand-icon">Q</span>
            <span>Queue<span>Flow</span></span>
          </Link>
          <Link className="admin-link" to="/admin/login">Staff sign in <span aria-hidden="true">↗</span></Link>
        </header>
        <div className="status-card">
          <div className="customer-icon">🔎</div>
          <span className="form-step">TOKEN LOOKUP</span>
          <h2>Token not found</h2>
          <p>We couldn’t find this token. It may have expired or the link may be incorrect.</p>
          <Link className="customer-submit status-action" to="/customer">Get a new token <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    );
  }

  const waitingCustomers = queue
    .filter((item) => item.status === "Waiting")
    .sort((a, b) => (a.tokenNumber || a.id) - (b.tokenNumber || b.id));

  const currentServing = queue.find((item) => item.status === "Serving");
  const currentNumber = currentServing
    ? currentServing.tokenNumber || currentServing.token || currentServing.id
    : null;

  const waitingPosition =
    customerToken.status === "Waiting"
      ? waitingCustomers.findIndex(
          (item) => String(item.id) === String(tokenId),
        ) + 1
      : 0;

  const statusColor = {
    Waiting: "waiting",
    Serving: "serving",
    Completed: "completed",
  };

  return (
    <div className="customer-portal customer-status-page">
      <header className="customer-topbar">
        <Link className="customer-brand" to="/" aria-label="QueueFlow home">
          <span className="customer-brand-icon">Q</span>
          <span>Queue<span>Flow</span></span>
        </Link>
        <Link className="admin-link" to="/admin/login">Staff sign in <span aria-hidden="true">↗</span></Link>
      </header>
      <div className="status-card">
        <div className="customer-icon">🎟️</div>
        <span className="form-step">YOU’RE IN THE QUEUE</span>
        <h1>Your token is ready</h1>
        <p>Thanks, {customerToken.customerName || customerToken.name}. We’ll keep your place for you.</p>

        <div className="token-display">
          <span>YOUR TOKEN NUMBER</span>
          <h2>#{customerToken.tokenNumber || customerToken.token || customerToken.id}</h2>
        </div>

        <div className="customer-details">
          <p>
            <strong>Customer:</strong>
            {customerToken.customerName || customerToken.name}
          </p>

          <p>
            <strong>Service:</strong>
            {customerToken.service}
          </p>

          <p>
            <strong>Status:</strong>
            <span className={statusColor[customerToken.status] || ""}>
              {customerToken.status}
            </span>
          </p>
        </div>

        <div className="queue-information">
          <div>
            <h3>{currentNumber ? `#${currentNumber}` : "--"}</h3>
            <p>Currently Serving</p>
          </div>

          <div>
            <h3>{customerToken.status === "Waiting" ? waitingPosition : 0}</h3>
            <p>Your Waiting Position</p>
          </div>
        </div>

        <div className="status-message">
          {customerToken.status === "Waiting" &&
            "⏳ Please wait. Your turn will come soon."}

          {customerToken.status === "Serving" &&
            "🔔 It is your turn! Please proceed to the counter."}

          {customerToken.status === "Completed" &&
            "✅ Your service has been completed."}
        </div>

        <Link to="/customer" className="back-link">
          ← Get another token
        </Link>
      </div>
      <footer className="customer-footer">
        <span>© 2026 QueueFlow</span>
        <span>Thoughtful service starts here.</span>
      </footer>
    </div>
  );
}

export default CustomerTokenStatus;
