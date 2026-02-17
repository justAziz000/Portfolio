import { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!heroRef.current) return;
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = (clientX / innerWidth - 0.5) * 20;
            const y = (clientY / innerHeight - 0.5) * 20;
            heroRef.current.style.setProperty('--mouse-x', `${x}px`);
            heroRef.current.style.setProperty('--mouse-y', `${y}px`);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero section" id="home" ref={heroRef}>
            {/* Background elements */}
            <div className="hero__bg">
                <div className="hero__orb hero__orb--1" />
                <div className="hero__orb hero__orb--2" />
                <div className="hero__orb hero__orb--3" />
                <div className="hero__grid" />
            </div>

            <div className="hero__content container">
                <div className="hero__text">
                    <div className="hero__badge animate-in animate-delay-1">
                        <span className="hero__badge-dot" />
                        Открыт для новых проектов
                    </div>

                    <h1 className="hero__title animate-in animate-delay-2">
                        Привет! Я{' '}
                        <span className="hero__name">Frontend</span>
                        <br />
                        <span className="hero__name">Разработчик</span>
                    </h1>

                    <p className="hero__description animate-in animate-delay-3">
                        Мне <strong>16 лет</strong>, и я уже <strong>2 года</strong> создаю
                        современные веб-интерфейсы. Превращаю идеи в красивые, быстрые и
                        удобные веб-приложения с помощью React, TypeScript и современных
                        технологий.
                    </p>

                    <div className="hero__actions animate-in animate-delay-4">
                        <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7" rx="1" />
                                <rect x="14" y="3" width="7" height="7" rx="1" />
                                <rect x="3" y="14" width="7" height="7" rx="1" />
                                <rect x="14" y="14" width="7" height="7" rx="1" />
                            </svg>
                            Мои проекты
                        </button>
                        <button className="btn btn-secondary" onClick={() => scrollTo('contact')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            Написать мне
                        </button>
                    </div>

                    <div className="hero__stats animate-in animate-delay-5">
                        <div className="hero__stat">
                            <span className="hero__stat-number">2+</span>
                            <span className="hero__stat-label">Года опыта</span>
                        </div>
                        <div className="hero__stat-divider" />
                        <div className="hero__stat">
                            <span className="hero__stat-number">10+</span>
                            <span className="hero__stat-label">Проектов</span>
                        </div>
                        <div className="hero__stat-divider" />
                        <div className="hero__stat">
                            <span className="hero__stat-number">5+</span>
                            <span className="hero__stat-label">Технологий</span>
                        </div>
                    </div>
                </div>

                <div className="hero__visual animate-in animate-delay-3">
                    <div className="hero__code-window">
                        <div className="hero__code-header">
                            <div className="hero__code-dots">
                                <span style={{ background: '#ff5f57' }} />
                                <span style={{ background: '#ffbd2e' }} />
                                <span style={{ background: '#28ca42' }} />
                            </div>
                            <span className="hero__code-title">portfolio.tsx</span>
                        </div>
                        <div className="hero__code-body">
                            <pre><code>{`const developer = {
  name: "Frontend Dev",
  age: 16,
  experience: "2 years",
  passion: "Creating amazing UIs",
  skills: [
    "React", "TypeScript",
    "JavaScript", "CSS",
    "Node.js", "Tailwind"
  ],
  motto: "Код — мой холст 🎨"
};`}</code></pre>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero__scroll-indicator animate-in animate-delay-5">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel" />
                </div>
                <span>Листай вниз</span>
            </div>
        </section>
    );
};

export default Hero;
