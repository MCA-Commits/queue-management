import "../styles/DisplayBoard.css";

function DisplayBoard({ current, queue }) {
    const tokens = Array.isArray(queue) ? queue : [];
    const upcoming = tokens
        .filter(item => item.status === "Waiting")
        .slice(0, 3);
    const currentToken = current
        ? (current.tokenNumber || current.token || current.id)
        : "None";

    return (
        <div className="display-board">
            <h1>Queue Management</h1>

            <h2>NOW SERVING</h2>

            <h1 className="current-token">
                {currentToken}
            </h1>

            <h2>UPCOMING TOKENS</h2>

            {upcoming.map(item => (
                <p key={item.id}>
                    {item.tokenNumber || item.token || item.id} - {item.customerName || item.name}
                </p>
            ))}
        </div>
    );
}

export default DisplayBoard;
