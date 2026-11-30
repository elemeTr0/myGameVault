
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../login.css";

export default function Login() {
    const navigate = useNavigate();
    const [username, setUser] = useState("");
    const [password, setPw] = useState("");
    const [error, setError] = useState("");

    async function handleLogin() {
        try {
            const response = await fetch("http://localhost:5000/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setError("");
            navigate("/");

        } catch (error) {
            console.error("Login error:", error);
            setError("Could not connect to the server.");
        }
    }

    return (
        <div className="auth-page">
            <Link to="/" className="back-link">
                ← Back to GameVault
            </Link>

            <div className="auth-card">
                <div className="auth-header">
                    <h1>GAME<span>VAULT</span></h1>
                    <p>Welcome back, player.</p>
                    <h2>Sign in</h2>
                    <p className="auth-subtitle">
                        Continue managing your game collection.
                    </p>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin();
                }}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={e => setUser(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={e => setPw(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button type="submit" className="auth-button">
                        LOG IN <span>→</span>
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        New to GameVault?
                        <Link to="/signup"> Create an account</Link>
                    </p>
                </div>
            </div>

            <p className="auth-bottom-text">
                YOUR COLLECTION. YOUR RULES.
            </p>
        </div>
    );
}
