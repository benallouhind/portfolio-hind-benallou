import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/motion';

const About = () => {
    const { language } = useLanguage();
    const t = content[language].about;

    return (
        <section id="about" className="section-padding container">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
            >
                <h2 className="section-title text-gradient">{t.title}</h2>
                <div className="glass-card about-card" style={{ padding: '40px', marginTop: '30px' }}>
                    {t.description.map((line, index) => (
                        <p key={index} style={{ marginBottom: '15px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                            {line}
                        </p>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default About;
