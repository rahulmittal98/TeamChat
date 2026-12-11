import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="landing-footer">
            <Link to="/" className="brand">
                <span className="brand-icon">T</span>
                TeamChat
            </Link>

            <p>
                © 2026 TeamChat. Built for better teamwork.
            </p>
        </footer>
    );
}

export default Footer;