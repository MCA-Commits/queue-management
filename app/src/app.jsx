
import { useState, useEffect } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import CustomerPortal from "./views/CustomerPortal.jsx";
import CustomerTokenStatus from "./views/CustomerTokenStatus.jsx";
import CustomerLogin from "./views/CustomerLogin.jsx";
import AdminLogin from "./views/AdminLogin.jsx";
import AccessHome from "./views/AccessHome.jsx";
import { useAuth } from "./auth/useAuth.js";

function App() {
  const { user, isAdmin, loading, sessionError } = useAuth();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [tokens, setTokens] = useState([
    { id: 101, name: "Arun Kumar", service: "General", status: "Waiting", time: "09:00 AM" },
    { id: 102, name: "Priya", service: "Account", status: "Waiting", time: "09:05 AM" },
    { id: 103, name: "Rahul", service: "General", status: "Serving", time: "09:10 AM" },
    { id: 104, name: "Sneha", service: "Enquiry", status: "Waiting", time: "09:15 AM" }
  ]);

  const [name, setName] = useState("");
  const [service, setService] = useState("General");
  const [search, setSearch] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const waitingCount = tokens.filter(t => t.status === "Waiting").length;
  const servingCount = tokens.filter(t => t.status === "Serving").length;
  const completedCount = tokens.filter(t => t.status === "Completed").length;

  const generateToken = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter customer name");
      return;
    }

    const newToken = {
      id: tokens.length
        ? Math.max(...tokens.map(t => t.id)) + 1
        : 101,
      name: name.trim(),
      service,
      status: "Waiting",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setTokens(prev => [...prev, newToken]);
    setName("");
  };

  const generateCustomerToken = ({ customerName, service }) => {
    const newToken = {
      id: tokens.length ? Math.max(...tokens.map(token => token.id)) + 1 : 101,
      tokenNumber: tokens.length
        ? Math.max(...tokens.map(token => token.tokenNumber || token.id)) + 1
        : 101,
      name: customerName,
      service,
      status: "Waiting",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      }),
      createdAt: new Date().toISOString()
    };

    setTokens(prev => [...prev, newToken]);
    return newToken;
  };

  const callNext = () => {
    const next = tokens.find(t => t.status === "Waiting");

    if (!next) {
      alert("No customers waiting!");
      return;
    }

    setTokens(prev =>
      prev.map(t =>
        t.id === next.id
          ? { ...t, status: "Serving" }
          : t.status === "Serving"
            ? { ...t, status: "Completed" }
            : t
      )
    );
  };

  const completeToken = (id) => {
    setTokens(prev =>
      prev.map(t =>
        t.id === id ? { ...t, status: "Completed" } : t
      )
    );
  };

  const cancelToken = (id) => {
    setTokens(prev =>
      prev.filter(t => t.id !== id)
    );
  };

  const filteredTokens = tokens.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    String(t.id).includes(search)
  );

  const navigation = [
    { name: "Dashboard", icon: "📊" },
    { name: "Queue Management", icon: "📋" },
    { name: "Generate Token", icon: "🎫" }
  ];

  return (
    <Routes>
      <Route path="/customer/login" element={<CustomerLogin />} />
      <Route
        path="/customer"
        element={
          loading ? (
            <main className="auth-loading" aria-live="polite">Checking your sign-in…</main>
          ) : !user ? (
            <Navigate to="/customer/login" replace />
          ) : (
            <CustomerPortal
              queue={tokens}
              onGenerateToken={generateCustomerToken}
            />
          )
        }
      />
      <Route
        path="/customer/token/:tokenId"
        element={
          loading ? (
            <main className="auth-loading" aria-live="polite">Checking your sign-in…</main>
          ) : !user ? (
            <Navigate to="/customer/login" replace />
          ) : (
            <CustomerTokenStatus queue={tokens} />
          )
        }
      />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/"
        element={<AccessHome />}
      />
      <Route
        path="/admin"
        element={
          loading ? (
            <main className="auth-loading" aria-live="polite">Checking your sign-in…</main>
          ) : !isAdmin ? (
            <Navigate to="/admin/login" replace />
          ) : (
          <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">Q</span>
          <div>
            <h2>QueueFlow</h2>
            <p>Queue Management</p>
          </div>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">MAIN MENU</p>

          {navigation.map(item => (
            <button
              key={item.name}
              className={`nav-item ${
                activeTab === item.name ? "active" : ""
              }`}
              onClick={() => setActiveTab(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}

          <Link className="nav-item customer-nav-link" to="/customer">
            <span>🧑‍💼</span>
            Customer Portal
          </Link>
        </div>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="avatar">A</div>
            <div>
              <h4>Administrator</h4>
              <p>Admin access</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>{activeTab}</h2>
            <p>Manage your customer queue efficiently.</p>
          </div>

          <div className="topbar-right">
            <div className="live-status">
              <span className="live-dot"></span>
              System Online
            </div>
            <div className="clock">
              {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </header>

        {sessionError && (
          <p className="auth-inline-error" role="alert">
            {sessionError}
          </p>
        )}

        {/* Dashboard */}
        {activeTab === "Dashboard" && (
          <section className="page-content">

            <div className="welcome-section">
              <div>
                <h1>Welcome Back, Admin! 👋</h1>
                <p>Here's what's happening with your queue today.</p>
              </div>
              <button
                className="primary-btn"
                onClick={() => setActiveTab("Generate Token")}
              >
                + Generate Token
              </button>
            </div>

            <div className="stats-grid">

              <div className="stat-card blue">
                <div className="stat-icon">👥</div>
                <p>Total Customers</p>
                <h2>{tokens.length}</h2>
                <span>All registered tokens</span>
              </div>

              <div className="stat-card orange">
                <div className="stat-icon">⏳</div>
                <p>Waiting Customers</p>
                <h2>{waitingCount}</h2>
                <span>Customers in queue</span>
              </div>

              <div className="stat-card green">
                <div className="stat-icon">🟢</div>
                <p>Currently Serving</p>
                <h2>{servingCount}</h2>
                <span>Active service</span>
              </div>

              <div className="stat-card purple">
                <div className="stat-icon">✓</div>
                <p>Completed</p>
                <h2>{completedCount}</h2>
                <span>Finished services</span>
              </div>

            </div>

            <div className="dashboard-grid">

              <div className="content-card">
                <div className="card-header">
                  <div>
                    <h3>Current Queue</h3>
                    <p>Latest customer activities</p>
                  </div>
                  <button
                    className="text-btn"
                    onClick={() => setActiveTab("Queue Management")}
                  >
                    View All →
                  </button>
                </div>

                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Token</th>
                        <th>Customer</th>
                        <th>Service</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tokens.slice(0, 5).map(token => (
                        <tr key={token.id}>
                          <td>#{token.id}</td>
                          <td>{token.name}</td>
                          <td>{token.service}</td>
                          <td>
                            <span className={`status ${token.status.toLowerCase()}`}>
                              {token.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="content-card quick-actions">
                <h3>Quick Actions</h3>
                <p>Manage your queue quickly.</p>

                <button
                  className="action-btn"
                  onClick={() => setActiveTab("Generate Token")}
                >
                  🎫 Generate New Token
                </button>

                <button className="action-btn" onClick={callNext}>
                  📢 Call Next Customer
                </button>

                <button
                  className="action-btn"
                  onClick={() => setActiveTab("Queue Management")}
                >
                  📋 Manage Queue
                </button>
              </div>

            </div>
          </section>
        )}

        {/* Queue Management */}
        {activeTab === "Queue Management" && (
          <section className="page-content">

            <div className="welcome-section">
              <div>
                <h1>Queue Management</h1>
                <p>Monitor and manage all customer tokens.</p>
              </div>

              <button className="primary-btn" onClick={callNext}>
                📢 Call Next
              </button>
            </div>

            <div className="queue-summary">
              <div><h2>{waitingCount}</h2><p>Waiting</p></div>
              <div><h2>{servingCount}</h2><p>Serving</p></div>
              <div><h2>{completedCount}</h2><p>Completed</p></div>
            </div>

            <div className="content-card">
              <div className="card-header">
                <div>
                  <h3>Customer Queue</h3>
                  <p>All token information</p>
                </div>

                <input
                  className="search-input"
                  type="text"
                  placeholder="Search token or customer..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Token Number</th>
                      <th>Customer Name</th>
                      <th>Service</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredTokens.map(token => (
                      <tr key={token.id}>
                        <td>#{token.id}</td>
                        <td>{token.name}</td>
                        <td>{token.service}</td>
                        <td>{token.time}</td>
                        <td>
                          <span className={`status ${token.status.toLowerCase()}`}>
                            {token.status}
                          </span>
                        </td>
                        <td>
                          {token.status !== "Completed" && (
                            <button
                              className="small-btn"
                              onClick={() => completeToken(token.id)}
                            >
                              Complete
                            </button>
                          )}

                          <button
                            className="delete-btn"
                            onClick={() => cancelToken(token.id)}
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredTokens.length === 0 && (
                      <tr>
                        <td colSpan="6">No matching customers found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </section>
        )}

        {/* Generate Token */}
        {activeTab === "Generate Token" && (
          <section className="page-content">

            <div className="welcome-section">
              <div>
                <h1>Generate New Token</h1>
                <p>Create a new customer token.</p>
              </div>
            </div>

            <div className="content-card token-form-card">
              <div className="form-heading">
                <div className="form-icon">🎫</div>
                <h2>Customer Registration</h2>
                <p>Enter customer details to generate a queue token.</p>
              </div>

              <form onSubmit={generateToken}>

                <label>Customer Name</label>
                <input
                  type="text"
                  placeholder="Enter customer name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />

                <label>Select Service</label>
                <select
                  value={service}
                  onChange={e => setService(e.target.value)}
                >
                  <option value="General">General Service</option>
                  <option value="Account">Account Service</option>
                  <option value="Enquiry">Customer Enquiry</option>
                  <option value="Payment">Payment Service</option>
                </select>

                <button type="submit" className="primary-btn full-btn">
                  Generate Token →
                </button>

              </form>

              <div className="token-note">
                <span>💡</span>
                A unique token number will be generated automatically.
              </div>
            </div>

          </section>
        )}

        <footer className="footer">
          <p>© 2026 QueueFlow | Queue Management System</p>
          <p>Designed for efficient customer service.</p>
        </footer>

      </main>
          </div>
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
