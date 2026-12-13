
import "../styles/QueueManagement.css";

function QueueManagement({ queue, onRemove }) {

    const waitingCustomers = queue.filter(
        customer => customer.status === "Waiting"
    );

    return (
        <div className="queue-container">

            <h2>Queue Management</h2>

            <h3>
                Total Waiting: {waitingCustomers.length}
            </h3>

            {waitingCustomers.map(customer => (
                <div key={customer.id} className="customer">

                    <h4>{customer.token}</h4>

                    <p>Name: {customer.name}</p>

                    <p>Status: {customer.status}</p>

                    <button onClick={() => onRemove(customer.id)}>
                        Remove
                    </button>

                </div>
            ))}

        </div>
    );
}

export default QueueManagement;
