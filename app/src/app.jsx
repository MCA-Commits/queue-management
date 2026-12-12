
import React, { useState } from "react";
import TokenGeneration from "./views/TokenGeneration";
import "./App.css";

function App() {
  const [customers, setCustomers] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("queueCustomers") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [nextTokenNumber, setNextTokenNumber] = useState(() => {
    return Number(localStorage.getItem("nextTokenNumber")) || 101;
  });

  const handleTokenGenerated = (customer) => {
    const updatedCustomers = [...customers, customer];

    setCustomers(updatedCustomers);
    setNextTokenNumber(nextTokenNumber + 1);

    localStorage.setItem(
      "queueCustomers",
      JSON.stringify(updatedCustomers)
    );

    localStorage.setItem(
      "nextTokenNumber",
      String(nextTokenNumber + 1)
    );
  };

  return (
    <div className="app">
      <header className="navbar">
        <h2>Queue<span>Flow</span></h2>
        <p>Smart Queue Management System</p>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <h1>Welcome to Queue Management</h1>
          <p>
            Generate your token and wait for your turn.
          </p>
        </section>

        <TokenGeneration
          onTokenGenerated={handleTokenGenerated}
          nextTokenNumber={nextTokenNumber}
        />

        <section className="queue-summary">
          <div className="summary-card">
            <h3>{customers.length}</h3>
            <p>Total Tokens Generated</p>
          </div>

          <div className="summary-card">
            <h3>
              {customers.filter(
                (customer) => customer.status === "Waiting"
              ).length}
            </h3>
            <p>Waiting Customers</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>QueueFlow © 2026 | Queue Management System</p>
      </footer>
    </div>
  );
}

export default App;
