import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/motion';
import '../styles/hero.css';

const Hero = () => {
    const { language } = useLanguage();
    const t = content[language].hero;

    return (
        <section id="hero" className="hero-section">
            <div className="hero-background">
                <div className="gradient-sphere"></div>
            </div>

            <div className="container hero-content">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2 variants={fadeInUp} className="greeting">Hello, I'm</motion.h2>
                    <motion.h1 variants={fadeInUp} className="name text-gradient">{t.name}</motion.h1>
                    <motion.h3 variants={fadeInUp} className="title">{t.title}</motion.h3>
                    <motion.p variants={fadeInUp} className="bio">{t.bio}</motion.p>

                    <motion.div variants={fadeInUp} className="hero-btns">
                        <a href="#projects" className="btn-primary">{t.btnProject}</a>
                        <a href="#contact" className="btn-outline">{t.btnContact}</a>
                        {/* CV Button is in Navbar now, but could be here too if desired, keeping strictly to design */}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
