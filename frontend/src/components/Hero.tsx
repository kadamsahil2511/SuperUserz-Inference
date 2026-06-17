import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const [currentUseCase, setCurrentUseCase] = useState(0);

    // Creative rotating use cases - wild & fun ideas!
    const useCases = [
        "🎓 Create L&D training modules in minutes",
        "📚 Turn boring textbooks into viral TikToks",
        "🎬 Make movie-quality explainers for students",
        "🚀 Transform startup pitches into mini-documentaries",
        "🧠 Simplify quantum physics for your grandma",
        "🎮 Build game tutorials that don't suck",
        "🍳 Turn recipes into Gordon Ramsay-style videos",
        "💼 Make onboarding videos that don't bore people to death",
        "🎸 Create music tutorials that actually slap",
        "🔬 Explain your thesis like you're 5",
        "🏋️ Build workout guides that motivate, not intimidate",
        "🌍 Turn travel blogs into wanderlust reels",
        "🎭 Create meme-worthy educational content",
        "🛸 Make alien-level sci-fi explainers",
        "🎪 Turn product demos into entertainment",
    ];

    // Rotate through use cases every 2 seconds
    useEffect(() => {
        const useCaseTimer = setInterval(() => {
            setCurrentUseCase((prev) => (prev + 1) % useCases.length);
        }, 2000);

        return () => clearInterval(useCaseTimer);
    }, [useCases.length]);

    const navigate = useNavigate();

    const handleJoinClick = () => {
        navigate('/signup');
    };

    return (
        <section className="hero">
            <div className="hero-container">
                {/* Status badges */}
                <div className="hero-badges">
                    <span className="status-badge">
                        <span className="dot"></span>
                        EST. 2025
                    </span>
                    <span className="status-badge">v2.0</span>
                </div>

                {/* Main headline */}
                <h1 className="hero-title">
                    <span className="hero-title-text">Simplify <em>everything, literally</em></span>
                </h1>

                {/* Rotating Use Cases */}
                <div className="hero-subtitle-container">
                    <p className="hero-subtitle mono use-case-text" key={currentUseCase}>
                        {useCases[currentUseCase]}
                    </p>
                </div>

                {/* Single CTA Button */}
                <button className="hero-cta" onClick={handleJoinClick}>
                    Join Waitlist
                    <ArrowRight size={20} className="cta-arrow" />
                </button>
            </div>
        </section>
    );
};

export default Hero;
