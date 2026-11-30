
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../signup.css";

export default function Signup() {
    const navigate = useNavigate();

    const [username, setUser] = useState("");
    const [password, setPw] = useState("");
    const [cpassword, setCPw] = useState("");
    const [error, setError] = useState("");

    async function handleSignup() {
        try {
            const response = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                    confirm_pw: cpassword,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setError("");
            navigate("/login");

        } catch (error) {
            console.error("Signup error:", error);
            setError("Could not connect to the server.");
        }
    }

    return (
        <div className="auth-page">
            <Link to="/" className="back-link">
                ← Back to GameVault
            </Link>

            <div className="auth-card signup-card">
                <div className="auth-header">
                    <h1>GAME<span>VAULT</span></h1>
                    <p>Start building your collection.</p>

                    <h2>Create account</h2>
                    <p className="auth-subtitle">
                        Join GameVault and keep track of your games.
                    </p>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    handleSignup();
                }}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Choose a username"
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
                            placeholder="Create a password"
                            value={password}
                            onChange={e => setPw(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="confirm-password">Confirm password</label>
                        <input
                            id="confirm-password"
                            type="password"
                            placeholder="Repeat your password"
                            value={cpassword}
                            onChange={e => setCPw(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button type="submit" className="auth-button">
                        CREATE ACCOUNT <span>→</span>
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?
                        <Link to="/login"> Log in</Link>
                    </p>
                </div>
            </div>

            <p className="auth-bottom-text">
                YOUR COLLECTION. YOUR RULES.
            </p>
        </div>
    );
}
