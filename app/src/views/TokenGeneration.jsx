
import React, { useState } from "react";
import { generateToken } from "../controllers/TokenController";
import "../styles/TokenGeneration.css";

function TokenGeneration({ onTokenGenerated, nextTokenNumber = 101 }) {
    const [name, setName] = useState("");
    const [token, setToken] = useState(null);
    const [error, setError] = useState("");

    const handleGenerate = () => {
        const newToken = generateToken(name, nextTokenNumber);

        if (!newToken) {
            setError("Please enter your name");
            return;
        }

        onTokenGenerated(newToken);
        setToken(newToken);
        setName("");
        setError("");
    };

    return (
        <div className="token-container">
            <h2>Queue Token Generation</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={handleGenerate}>
                Generate Token
            </button>

            {error && <p>{error}</p>}

            {token && (
                <div>
                    <h3>Your Token: {token.token}</h3>
                    <p>Name: {token.name}</p>
                    <p>Status: {token.status}</p>
                </div>
            )}
        </div>
    );
}

export default TokenGeneration;
