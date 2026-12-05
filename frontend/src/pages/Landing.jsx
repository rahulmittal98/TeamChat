
import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
    return (
        <div className="landing-page">

            {/* Navigation */}
            <header className="landing-header">
                <Link to="/" className="brand">
                    <span className="brand-icon">T</span>
                    TeamChat
                </Link>

                <nav className="landing-nav">
                    <a href="#features">Features</a>
                    <Link to="/login" className="nav-login">
                        Login
                    </Link>
                    <Link to="/register" className="nav-register">
                        Get Started
                    </Link>
                </nav>
            </header>

            <main>

                {/* Hero Section */}
                <section className="landing-hero">

                    <div className="hero-content">
                        <span className="hero-tag">
                            ✨ Collaboration made simple
                        </span>

                        <h1>
                            Great teamwork
                            <br />
                            starts with <span>better conversations.</span>
                        </h1>

                        <p>
                            Bring your team together, share ideas,
                            collaborate effortlessly and get work done
                            with TeamChat.
                        </p>

                        <div className="hero-actions">
                            <Link to="/register" className="primary-button">
                                Get Started Free <span>→</span>
                            </Link>

                            <Link to="/login" className="secondary-button">
                                Sign In
                            </Link>
                        </div>

                        <div className="hero-note">
                            <span>✓</span> Built for modern teams
                            <span>✓</span> Simple collaboration
                        </div>
                    </div>

                    {/* Workspace Preview */}
                    <div className="hero-visual">
                        <div className="workspace-card">

                            <div className="workspace-topbar">
                                <div className="window-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>

                                <span>TeamChat Workspace</span>
                            </div>

                            <div className="workspace-body">

                                <aside className="workspace-sidebar">
                                    <h4>Workspace</h4>
                                    <p className="active-channel">▦ General</p>
                                    <p>▦ Development</p>
                                    <p>▦ Announcements</p>

                                    <h4>Direct Messages</h4>
                                    <p>🟢 Alex</p>
                                    <p>🟢 Priya</p>
                                    <p>🟡 Sam</p>
                                </aside>

                                <div className="workspace-chat">
                                    <h3># general</h3>

                                    <div className="chat-divider"></div>

                                    <div className="preview-message">
                                        <div className="avatar avatar-purple">
                                            A
                                        </div>

                                        <div>
                                            <strong>Alex Morgan</strong>
                                            <p>
                                                Hey team! Ready to kick off
                                                our new project? 🚀
                                            </p>
                                        </div>
                                    </div>

                                    <div className="preview-message">
                                        <div className="avatar avatar-green">
                                            P
                                        </div>

                                        <div>
                                            <strong>Priya Sharma</strong>
                                            <p>
                                                Absolutely! Let's collaborate
                                                and make it happen.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="preview-input">
                                        Message #general...
                                        <span>➤</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="floating-badge">
                            💬 Conversations that move work forward
                        </div>

                        <div className="decorative-circle circle-one"></div>
                        <div className="decorative-circle circle-two"></div>
                    </div>
                </section>

                {/* Features */}
                <section className="landing-features" id="features">

                    <div className="section-heading">
                        <span className="section-eyebrow">
                            MADE FOR TEAMWORK
                        </span>

                        <h2>
                            Everything your team needs
                            <span> to connect</span>
                        </h2>

                        <p>
                            Less confusion. Better conversations.
                            More meaningful work.
                        </p>
                    </div>

                    <div className="feature-grid">

                        <article className="feature-card">
                            <div className="feature-icon purple-icon">
                                💬
                            </div>

                            <h3>Real-time Messaging</h3>

                            <p>
                                Stay connected with instant conversations
                                and never miss important updates.
                            </p>

                            <span className="feature-link">
                                Communicate better →
                            </span>
                        </article>

                        <article className="feature-card">
                            <div className="feature-icon green-icon">
                                👥
                            </div>

                            <h3>Team Channels</h3>

                            <p>
                                Organize discussions by projects,
                                teams and topics in one workspace.
                            </p>

                            <span className="feature-link">
                                Stay organized →
                            </span>
                        </article>

                        <article className="feature-card">
                            <div className="feature-icon blue-icon">
                                🚀
                            </div>

                            <h3>Work Together</h3>

                            <p>
                                Share ideas, coordinate tasks
                                and bring your team's work together.
                            </p>

                            <span className="feature-link">
                                Get productive →
                            </span>
                        </article>

                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="landing-cta">
                    <div className="cta-decoration"></div>

                    <span className="section-eyebrow">
                        YOUR TEAM. YOUR WORKSPACE.
                    </span>

                    <h2>Better teamwork starts here.</h2>

                    <p>
                        Bring your people and conversations together
                        in one place.
                    </p>

                    <Link to="/register" className="primary-button">
                        Create Your Account <span>→</span>
                    </Link>
                </section>

            </main>

            {/* Footer */}
            <footer className="landing-footer">
                <Link to="/" className="brand">
                    <span className="brand-icon">T</span>
                    TeamChat
                </Link>

                <p>
                    © 2026 TeamChat. Built for better teamwork.
                </p>
            </footer>

        </div>
    );
}

export default Landing;
