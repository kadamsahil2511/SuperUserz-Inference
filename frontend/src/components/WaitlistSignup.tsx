import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import type { CredentialResponse } from '@react-oauth/google';
import { Twitter, MessageCircle, Copy, Check, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './WaitlistSignup.css';

const WaitlistSignup = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [copied, setCopied] = useState(false);

    const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
        setStatus('loading');
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/waitlist/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ credential: credentialResponse.credential }),
            });

            const data = await response.json();
            if (response.ok) {
                setStatus('success');
                setMessage(data.message);
            } else {
                setStatus('error');
                setMessage(data.error || 'Something went wrong');
            }
        } catch {
            setStatus('error');
            setMessage('Failed to connect to server');
        }
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.origin);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareUrl = encodeURIComponent(window.location.origin);
    const shareText = encodeURIComponent("Just joined the waitlist for Nexi! Simplify everything, literally. 🚀");

    return (
        <div className="signup-page">
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="noise-overlay" aria-hidden="true"></div>
            <Header />

            <main className="signup-main">
                <div className="signup-card glass">
                    <button className="back-btn" onClick={() => navigate('/')}>
                        <ArrowLeft size={18} />
                        Back
                    </button>

                    {status === 'success' ? (
                        <div className="signup-success">
                            <div className="success-icon-wrapper">
                                <Check size={40} className="success-icon" />
                            </div>
                            <h2 className="signup-title">You're on the list!</h2>
                            <p className="signup-description">
                                Thanks for joining. We'll let you know as soon as you're in.
                                In the meantime, share Nexi with your friends!
                            </p>

                            <div className="social-shares">
                                <a
                                    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="share-btn twitter"
                                >
                                    <Twitter size={20} />
                                    Share on X
                                </a>
                                <a
                                    href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="share-btn whatsapp"
                                >
                                    <MessageCircle size={20} />
                                    WhatsApp
                                </a>
                                <button className="share-btn copy" onClick={handleCopyLink}>
                                    {copied ? <Check size={20} /> : <Copy size={20} />}
                                    {copied ? 'Copied!' : 'Copy Link'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="signup-form-content">
                            <h2 className="signup-title">Join the Future</h2>
                            <p className="signup-description">
                                Sign in with your Google account to secure your spot on the Nexi waitlist.
                            </p>

                            <div className="google-btn-wrapper">
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    onError={() => {
                                        setStatus('error');
                                        setMessage('Google Sign-In failed. Please try again.');
                                    }}
                                    useOneTap
                                    theme="filled_black"
                                    shape="pill"
                                />
                            </div>

                            {status === 'loading' && <p className="loading-text">Verifying...</p>}
                            {status === 'error' && <p className="error-message">{message}</p>}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default WaitlistSignup;
