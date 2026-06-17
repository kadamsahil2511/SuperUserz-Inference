import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Footer top */}
                <div className="footer-top">
                    <div className="footer-brand">
                        <span className="footer-logo mono">SuperUserz</span>
                        <p className="footer-tagline">Simplifying the future.</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h4 className="footer-heading mono">Products</h4>
                            <ul>
                                <li><a href="#workflows">Workflows</a></li>
                                <li><a href="#automation">Automation</a></li>
                                <li><a href="#api">API</a></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h4 className="footer-heading mono">Company</h4>
                            <ul>
                                <li><a href="#about">About</a></li>
                                <li><a href="#blogs">Blogs</a></li>
                                <li><a href="#careers">Careers</a></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h4 className="footer-heading mono">Legal</h4>
                            <ul>
                                <li><a href="#privacy">Privacy</a></li>
                                <li><a href="#terms">Terms</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Footer bottom */}
                <div className="footer-bottom">
                    <div className="footer-status">
                        <span className="status-badge">
                            <span className="dot"></span>
                            All Systems Operational
                        </span>
                    </div>

                    <p className="footer-copyright mono">
                        © {currentYear} SuperUserz Inc. All rights reserved.
                    </p>

                    <div className="footer-badges">
                        <span className="status-badge">[INDIA]</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
