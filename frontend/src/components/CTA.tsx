import './CTA.css';

const CTA = () => {
    const handleScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className="cta">
            <div className="cta-container">
                <div className="cta-content">
                    {/* Tagline */}
                    <p className="cta-tagline mono">
                        <span className="tagline-bracket">[</span>
                        Simplifying things
                        <span className="tagline-bracket">]</span>
                    </p>

                    {/* Description */}
                    <p className="cta-description">
                        Ready to transform how you work? Join our waitlist for early access to the future of automation.
                    </p>

                    {/* CTA Button */}
                    <button className="btn btn-primary btn-bracket cta-button" onClick={handleScrollToTop}>
                        Join Waitlist
                    </button>
                </div>

                {/* Metrics Grid */}
                <div className="cta-metrics">
                    <div className="metric">
                        <span className="metric-value mono">99.9%</span>
                        <span className="metric-label">Uptime</span>
                    </div>
                    <div className="metric">
                        <span className="metric-value mono">10K+</span>
                        <span className="metric-label">Users</span>
                    </div>
                    <div className="metric">
                        <span className="metric-value mono">&lt;50ms</span>
                        <span className="metric-label">Latency</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
