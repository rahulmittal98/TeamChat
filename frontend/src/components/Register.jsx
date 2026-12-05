
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Register({ onRegisterSuccess }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [team, setTeam] = useState("");

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password,
                        jobTitle,
                        team
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Registration failed"
                );
            }

            onRegisterSuccess();

        } catch (error) {
            setError(
                error.message || "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">

            {/* Header */}
            <header className="auth-header">
                <Link to="/" className="auth-brand">
                    <span className="auth-brand-icon">T</span>
                    TeamChat
                </Link>

                <div>
                    <span>Already a member?</span>
                    <Link to="/login" className="auth-header-link">
                        Sign in
                    </Link>
                </div>
            </header>

            {/* Main */}
            <main className="auth-layout">

                {/* Left panel */}
                <section className="auth-visual">
                    <div className="auth-visual-content">

                        <span className="auth-eyebrow">
                            A BETTER WAY TO WORK TOGETHER
                        </span>

                        <h1>
                            Your team.
                            <br />
                            Your ideas.
                            <br />
                            <span>One workspace.</span>
                        </h1>

                        <p>
                            Create your TeamChat account and bring
                            conversations, collaboration and your
                            team's ideas together.
                        </p>

                        <div className="auth-preview">
                            <span className="preview-dot"></span>
                            <span className="preview-dot"></span>
                            <span className="preview-dot"></span>

                            <div className="preview-message">
                                <strong># general</strong>
                                <p>
                                    A place for your team to connect,
                                    share ideas and get things done.
                                </p>
                            </div>

                            <div className="preview-message">
                                <strong>✨ Collaboration made simple</strong>
                                <p>
                                    Your next great idea starts with
                                    a conversation.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Registration form */}
                <section className="auth-form-section">
                    <div className="auth-form-card">

                        <div className="auth-form-heading">
                            <span className="auth-form-icon">✦</span>
                            <h2>Create your account</h2>
                            <p>
                                Get started with your team's workspace.
                            </p>
                        </div>

                        <form onSubmit={handleRegister}>

                            <label htmlFor="register-name">
                                Full name
                            </label>

                            <input
                                id="register-name"
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                autoComplete="name"
                            />

                            <label htmlFor="register-email">
                                Work email
                            </label>

                            <input
                                id="register-email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />

                            <label htmlFor="register-password">
                                Password
                            </label>

                            <input
                                id="register-password"
                                type="password"
                                placeholder="Create a password (8+ characters)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={8}
                                autoComplete="new-password"
                            />

                            <label htmlFor="register-job">
                                Job title <span className="optional">(optional)</span>
                            </label>

                            <input
                                id="register-job"
                                type="text"
                                placeholder="e.g. Software Developer"
                                value={jobTitle}
                                onChange={(e) => setJobTitle(e.target.value)}
                            />

                            <label htmlFor="register-team">
                                Team <span className="optional">(optional)</span>
                            </label>

                            <input
                                id="register-team"
                                type="text"
                                placeholder="e.g. Engineering"
                                value={team}
                                onChange={(e) => setTeam(e.target.value)}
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
                                {isLoading
                                    ? "Creating your account..."
                                    : "Create Account"}

                                {!isLoading && <span>→</span>}
                            </button>

                        </form>

                        <p className="auth-switch">
                            Already have an account?
                            <Link to="/login"> Sign in</Link>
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

export default Register;
