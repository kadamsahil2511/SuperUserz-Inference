import { useLocation, Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
    const location = useLocation();

    return (
        <div className="not-found-page">
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="noise-overlay" aria-hidden="true"></div>

            <div className="not-found-container">
                <div className="not-found-card glass">
                    <div className="terminal-header">
                        <div className="terminal-dots">
                            <span className="dot-red"></span>
                            <span className="dot-yellow"></span>
                            <span className="dot-green"></span>
                        </div>
                        <span className="terminal-title mono">404_error.log</span>
                    </div>

                    <div className="not-found-content">
                        <AlertTriangle size={48} className="error-icon" />
                        <h1 className="error-title mono">404: Not Found</h1>
                        <p className="error-message mono">
                            The page <span className="highlight-path">'{location.pathname}'</span> doesn't exist.
                        </p>

                        <Link to="/" className="back-btn">
                            <ArrowLeft size={18} />
                            <span>Return Home</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
