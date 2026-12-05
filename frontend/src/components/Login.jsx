
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Login failed");
            }

            localStorage.setItem("token", result.token);
            onLoginSuccess();

        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <header className="auth-header">
                <Link to="/" className="auth-brand">
                    <span className="auth-brand-icon">T</span>
                    TeamChat
                </Link>

                <div>
                    <span>New to TeamChat?</span>
                    <Link to="/register" className="auth-header-link">
                        Create account
                    </Link>
                </div>
            </header>

            <main className="auth-layout">

                <section className="auth-visual">
                    <div className="auth-visual-content">
                        <span className="auth-eyebrow">
                            YOUR TEAM. YOUR SPACE.
                        </span>

                        <h1>
                            Great work
                            <br />
                            starts with
                            <br />
                            <span>great conversations.</span>
                        </h1>

                        <p>
                            Connect with your team, share ideas,
                            and bring your work together in one
                            collaborative workspace.
                        </p>

                        <div className="auth-preview">
                            <span className="preview-dot"></span>
                            <span className="preview-dot"></span>
                            <span className="preview-dot"></span>

                            <div className="preview-message">
                                <strong>Alex Morgan</strong>
                                <p>Hey team! Ready to get started? 🚀</p>
                            </div>

                            <div className="preview-message">
                                <strong>Priya Sharma</strong>
                                <p>Absolutely. Let's make it happen!</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="auth-form-section">
                    <div className="auth-form-card">

                        <div className="auth-form-heading">
                            <span className="auth-form-icon">✦</span>
                            <h2>Welcome back</h2>
                            <p>Sign in to continue to your workspace.</p>
                        </div>

                        <form onSubmit={handleLogin}>

                            <label htmlFor="login-email">
                                Email address
                            </label>

                            <input
                                id="login-email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />

                            <label htmlFor="login-password">
                                Password
                            </label>

                            <input
                                id="login-password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />

                            {error && (
                                <p className="auth-error" role="alert">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="auth-submit"
                                disabled={isLoading}
                            >
                                {isLoading ? "Signing you in..." : "Sign In"}
                                {!isLoading && <span>→</span>}
                            </button>

                        </form>

                        <p className="auth-switch">
                            Don't have an account?
                            <Link to="/register"> Sign up</Link>
                        </p>

                    </div>
                </section>

            </main>

            <footer className="auth-footer">
                © 2026 TeamChat · Made for better teamwork
            </footer>

        </div>
    );
}

export default Login;
