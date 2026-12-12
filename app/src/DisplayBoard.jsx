import React from "react";
import "./DisplayBoard.css";

function DisplayBoard({ current, queue }) {
    const upcoming = queue
        .filter(item => item.status === "Waiting")
        .slice(0, 3);

    return (
        <div className="display-board">
            <h1>Queue Management</h1>

            <h2>NOW SERVING</h2>

            <h1 className="current-token">
                {current ? current.token : "None"}
            </h1>

            <h2>UPCOMING TOKENS</h2>

            {upcoming.map(item => (
                <p key={item.id}>
                    {item.token} - {item.name}
                </p>
            ))}
        </div>
    );
}

export default DisplayBoard;
