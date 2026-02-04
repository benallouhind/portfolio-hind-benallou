import React, { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../styles/navbar.css'; // Will create this separately or inline styles if preferred, but separate is cleaner for animations

const Navbar = () => {
    const { language, toggleLanguage } = useLanguage();
    const t = content[language].nav;
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#hero" className="logo text-gradient">HB.</a>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <a href="#hero" onClick={() => setIsOpen(false)}>{t.home}</a>
                    <a href="#about" onClick={() => setIsOpen(false)}>{t.about}</a>
                    <a href="#skills" onClick={() => setIsOpen(false)}>{t.skills}</a>
                    <a href="#experience" onClick={() => setIsOpen(false)}>{t.experience}</a>
                    <a href="#projects" onClick={() => setIsOpen(false)}>{t.projects}</a>
                    <a href="#certifications" onClick={() => setIsOpen(false)}>{t.certifications}</a>
                    <a href="#contact" onClick={() => setIsOpen(false)}>{t.contact}</a>
                    <a href="/cv.pdf" target="_blank" className="btn-outline" style={{ padding: '5px 15px', marginRight: '10px', fontSize: '0.9rem' }}>CV</a>
                    <button className="lang-btn" onClick={toggleLanguage}>
                        {language}
                    </button>
                </div>

                <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
