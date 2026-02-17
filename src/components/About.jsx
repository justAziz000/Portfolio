import './About.css';

const About = () => {
    const highlights = [
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                </svg>
            ),
            title: '2 года опыта',
            text: 'Начал свой путь в 14 лет и с тех пор непрерывно совершенствуюсь',
        },
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            ),
            title: 'Реальные проекты',
            text: 'Работал над коммерческими и командными проектами',
        },
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
            ),
            title: 'Быстрое обучение',
            text: 'Легко осваиваю новые фреймворки и инструменты',
        },
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
            ),
            title: 'Любовь к UI/UX',
            text: 'Создаю интерфейсы, которые радуют пользователей',
        },
    ];

    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="about__header">
                    <h2 className="section-title">Обо мне</h2>
                    <p className="section-subtitle">
                        Познакомимся поближе — расскажу о себе и своём пути в разработке
                    </p>
                </div>

                <div className="about__grid">
                    <div className="about__text-block">
                        <div className="about__avatar">
                            <div className="about__avatar-inner">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="10" cy="7" r="4" />
                                    <line x1="18" y1="8" x2="23" y2="13" />
                                    <line x1="23" y1="8" x2="18" y2="13" />
                                </svg>
                            </div>
                            <div className="about__avatar-ring" />
                        </div>

                        <div className="about__bio">
                            <p>
                                Привет! Мне <strong>16 лет</strong>, и я — фронтенд-разработчик
                                с <strong>двухлетним опытом</strong> создания веб-приложений.
                                Моё знакомство с программированием началось из любопытства, а
                                быстро переросло в настоящую страсть.
                            </p>
                            <p>
                                Я люблю создавать <strong>красивые и удобные интерфейсы</strong>,
                                уделяя внимание каждой детали — от анимаций до адаптивности.
                                Работал над реальными проектами, участвовал в командной разработке
                                и постоянно изучаю новые технологии.
                            </p>
                            <p>
                                Мой подход: <em>«Учиться каждый день, создавать с душой и никогда
                                    не останавливаться»</em>. Я амбициозен, целеустремлён и всегда
                                готов к новым вызовам! 🚀
                            </p>
                        </div>
                    </div>

                    <div className="about__highlights">
                        {highlights.map((item, index) => (
                            <div
                                className="about__highlight glass-card"
                                key={index}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="about__highlight-icon">{item.icon}</div>
                                <div>
                                    <h3 className="about__highlight-title">{item.title}</h3>
                                    <p className="about__highlight-text">{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
