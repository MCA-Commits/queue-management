import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CustomerPortal({ onGenerateToken }) {
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [service, setService] = useState("General");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const services = ["General", "Account", "Enquiry", "Customer Support"];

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
      <div className="customer-header">
        <h1>QueueFlow</h1>
        <p>Welcome to our Customer Portal</p>
        <span>Get your queue token online</span>
      </div>

      <div className="customer-card">
        <div className="customer-icon">🎫</div>

        <h2>Get Your Token</h2>
        <p>Enter your details to join the queue.</p>

        <form onSubmit={handleGenerateToken}>
          <label>Customer Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />

          <label>Select Service</label>

          <select value={service} onChange={(e) => setService(e.target.value)}>
            {services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate My Token →"}
          </button>
        </form>

        <div className="customer-note">
          💡 Your unique token number will be generated automatically.
        </div>
      </div>
    </div>
  );
}

export default CustomerPortal;
