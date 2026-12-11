import { Link } from "react-router-dom";

function Header() {
    return (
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
    );
}

export default Header;