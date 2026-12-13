
import "../styles/History.css";

function QueueHistory({ history, onClear }) {
    return (
        <div className="history-container">

            <h2>Queue History</h2>

            <h3>
                Total Served: {history.length}
            </h3>

            <table>
                <thead>
                    <tr>
                        <th>Token</th>
                        <th>Name</th>
                        <th>Status</th>
                        <th>Completed At</th>
                    </tr>
                </thead>

                <tbody>
                    {history.map((customer) => (
                        <tr key={customer.id}>
                            <td>{customer.tokenNumber || customer.token || customer.id}</td>
                            <td>{customer.customerName || customer.name}</td>
                            <td>{customer.status}</td>
                            <td>{customer.completedAt}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {history.length === 0 && (
                <p>No completed customers yet.</p>
            )}

            <button onClick={onClear}>
                Clear History
            </button>

        </div>
    );
}

export default QueueHistory;
