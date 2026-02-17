import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer" id="footer">
            <div className="container">
                <div className="footer__content">
                    <div className="footer__brand">
                        <a href="#home" className="footer__logo">
                            <span className="footer__logo-bracket">&lt;</span>
                            <span className="footer__logo-text">Dev</span>
                            <span className="footer__logo-bracket">/&gt;</span>
                        </a>
                        <p className="footer__tagline">
                            Создаю будущее веба, по одному пикселю за раз ✨
                        </p>
                    </div>

                    <div className="footer__links">
                        <a href="#home">Главная</a>
                        <a href="#about">Обо мне</a>
                        <a href="#skills">Навыки</a>
                        <a href="#projects">Проекты</a>
                        <a href="#contact">Контакты</a>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} Frontend Developer. Сделано с 💜 и React
                    </p>
                    <div className="footer__tech">
                        <span>React</span>
                        <span>•</span>
                        <span>Vite</span>
                        <span>•</span>
                        <span>CSS</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
