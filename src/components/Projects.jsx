import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Weather Dashboard',
            description: 'Приложение для отслеживания погоды в реальном времени с красивыми анимациями и прогнозом на неделю.',
            tech: ['React', 'TypeScript', 'API', 'CSS'],
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            icon: '🌤️',
            github: 'https://github.com',
            demo: 'https://example.com',
            featured: true,
        },
        {
            title: 'Task Manager Pro',
            description: 'Канбан-доска для управления задачами с drag & drop, фильтрами и тёмной темой.',
            tech: ['React', 'Node.js', 'Tailwind', 'LocalStorage'],
            gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            icon: '📋',
            github: 'https://github.com',
            demo: 'https://example.com',
            featured: true,
        },
        {
            title: 'Real-Time Chat',
            description: 'Чат-мессенджер в реальном времени с поддержкой комнат, эмодзи и уведомлений.',
            tech: ['React', 'Socket.io', 'Node.js', 'CSS'],
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            icon: '💬',
            github: 'https://github.com',
            demo: 'https://example.com',
            featured: true,
        },
        {
            title: 'Portfolio Generator',
            description: 'Инструмент для автоматической генерации стильных портфолио из JSON-данных.',
            tech: ['JavaScript', 'HTML', 'CSS', 'Vite'],
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            icon: '🎨',
            github: 'https://github.com',
            demo: 'https://example.com',
            featured: false,
        },
        {
            title: 'E-Commerce Landing',
            description: 'Адаптивный лендинг для интернет-магазина с каруселью товаров и анимациями при скролле.',
            tech: ['React', 'Tailwind', 'Framer Motion'],
            gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            icon: '🛒',
            github: 'https://github.com',
            demo: 'https://example.com',
            featured: false,
        },
        {
            title: 'Quiz App',
            description: 'Интерактивное приложение-викторина с таймером, анимациями и таблицей лидеров.',
            tech: ['TypeScript', 'React', 'CSS Modules'],
            gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
            icon: '🧠',
            github: 'https://github.com',
            demo: 'https://example.com',
            featured: false,
        },
    ];

    return (
        <section className="projects section" id="projects">
            <div className="container">
                <div className="projects__header">
                    <h2 className="section-title">Проекты</h2>
                    <p className="section-subtitle">
                        Подборка моих лучших работ — каждый проект отражает рост навыков и стремление к совершенству
                    </p>
                </div>

                <div className="projects__grid">
                    {projects.map((project, index) => (
                        <div
                            className={`projects__card glass-card ${project.featured ? 'projects__card--featured' : ''}`}
                            key={index}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="projects__card-preview" style={{ background: project.gradient }}>
                                <span className="projects__card-emoji">{project.icon}</span>
                                {project.featured && (
                                    <span className="projects__card-badge">⭐ Featured</span>
                                )}
                            </div>

                            <div className="projects__card-body">
                                <h3 className="projects__card-title">{project.title}</h3>
                                <p className="projects__card-description">{project.description}</p>

                                <div className="projects__card-tech">
                                    {project.tech.map((t, i) => (
                                        <span className="projects__card-tag" key={i}>
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="projects__card-actions">
                                    <a
                                        href={project.github}
                                        className="projects__card-link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub
                                    </a>
                                    <a
                                        href={project.demo}
                                        className="projects__card-link projects__card-link--demo"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                            <polyline points="15 3 21 3 21 9" />
                                            <line x1="10" y1="14" x2="21" y2="3" />
                                        </svg>
                                        Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
