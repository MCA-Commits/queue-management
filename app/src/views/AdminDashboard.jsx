import { getStatistics } from "../controllers/AdminController";
import "../styles/Dashboard.css";

function AdminDashboard({ queue, onNext, onReset }) {

    const stats = getStatistics(Array.isArray(queue) ? queue : []);

    return (
        <div className="dashboard">

            <h1>Admin Dashboard</h1>

            <div className="stats">

                <div className="card">
                    <h3>Total Customers</h3>
                    <h2>{stats.total}</h2>
                </div>

                <div className="card">
                    <h3>Waiting</h3>
                    <h2>{stats.waiting}</h2>
                </div>

                <div className="card">
                    <h3>Completed</h3>
                    <h2>{stats.completed}</h2>
                </div>

            </div>

            <button onClick={onNext}>
                Call Next
            </button>

            <button onClick={onReset}>
                Reset Queue
            </button>

        </div>
    );
}

export default AdminDashboard;