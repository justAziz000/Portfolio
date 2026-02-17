import { useState } from 'react';
import './Skills.css';

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: 'Все' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'tools', label: 'Инструменты' },
        { id: 'other', label: 'Другое' },
    ];

    const skills = [
        { name: 'JavaScript', level: 90, category: 'frontend', icon: '⚡', color: '#f7df1e' },
        { name: 'TypeScript', level: 80, category: 'frontend', icon: '🔷', color: '#3178c6' },
        { name: 'React', level: 88, category: 'frontend', icon: '⚛️', color: '#61dafb' },
        { name: 'HTML5', level: 95, category: 'frontend', icon: '🌐', color: '#e34f26' },
        { name: 'CSS3', level: 92, category: 'frontend', icon: '🎨', color: '#1572b6' },
        { name: 'Tailwind CSS', level: 85, category: 'frontend', icon: '💨', color: '#06b6d4' },
        { name: 'Node.js', level: 70, category: 'frontend', icon: '🟢', color: '#339933' },
        { name: 'Next.js', level: 65, category: 'frontend', icon: '▲', color: '#ffffff' },
        { name: 'Git', level: 82, category: 'tools', icon: '📦', color: '#f05032' },
        { name: 'VS Code', level: 90, category: 'tools', icon: '💻', color: '#007acc' },
        { name: 'Figma', level: 75, category: 'tools', icon: '🎯', color: '#f24e1e' },
        { name: 'Vite', level: 80, category: 'tools', icon: '⚡', color: '#646cff' },
        { name: 'REST API', level: 78, category: 'other', icon: '🔌', color: '#00cec9' },
        { name: 'Responsive Design', level: 92, category: 'other', icon: '📱', color: '#a29bfe' },
        { name: 'SEO Basics', level: 70, category: 'other', icon: '🔍', color: '#fdcb6e' },
        { name: 'Problem Solving', level: 85, category: 'other', icon: '🧩', color: '#e17055' },
    ];

    const filteredSkills = activeCategory === 'all'
        ? skills
        : skills.filter(s => s.category === activeCategory);

    return (
        <section className="skills section" id="skills">
            <div className="container">
                <div className="skills__header">
                    <h2 className="section-title">Навыки</h2>
                    <p className="section-subtitle">
                        Технологии и инструменты, с которыми я работаю каждый день
                    </p>
                </div>

                <div className="skills__categories">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`skills__category ${activeCategory === cat.id ? 'skills__category--active' : ''}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="skills__grid">
                    {filteredSkills.map((skill, index) => (
                        <div
                            className="skills__card glass-card"
                            key={skill.name}
                            style={{
                                '--skill-color': skill.color,
                                animationDelay: `${index * 0.05}s`,
                            }}
                        >
                            <div className="skills__card-header">
                                <span className="skills__card-icon">{skill.icon}</span>
                                <span className="skills__card-level">{skill.level}%</span>
                            </div>
                            <h3 className="skills__card-name">{skill.name}</h3>
                            <div className="skills__card-bar">
                                <div
                                    className="skills__card-fill"
                                    style={{ width: `${skill.level}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
