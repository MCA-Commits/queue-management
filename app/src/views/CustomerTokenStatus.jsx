import { useParams, Link } from "react-router-dom";

function CustomerTokenStatus({ queue = [] }) {
  const { tokenId } = useParams();

  const customerToken = queue.find(
    (item) => String(item.id) === String(tokenId),
  );

  if (!customerToken) {
    return (
      <div className="customer-status">
        <div className="status-card">
          <h2>Token Not Found</h2>
          <p>Your token could not be found.</p>
          <Link to="/customer">Get a New Token</Link>
        </div>
      </div>
    );
  }

  const waitingCustomers = queue
    .filter((item) => item.status === "Waiting")
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  const currentServing = queue.find((item) => item.status === "Serving");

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
    <div className="customer-status">
      <div className="status-card">
        <div className="customer-icon">🎫</div>

        <h1>Your Queue Token</h1>
        <p>Thank you for registering with QueueFlow.</p>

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
            <h3>{currentServing ? `#${currentServing.tokenNumber}` : "--"}</h3>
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
          Back to Customer Portal
        </Link>
      </div>
    </div>
  );
}

export default CustomerTokenStatus;
