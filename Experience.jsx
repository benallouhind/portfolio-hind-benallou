import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { fadeInUp, slideInLeft } from '../utils/motion';

const Experience = () => {
    const { language } = useLanguage();
    const t = content[language].experience;

    return (
        <section id="experience" className="section-padding container">
            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="section-title text-gradient"
                style={{ marginBottom: '50px' }}
            >
                {t.title}
            </motion.h2>

            <div className="timeline" style={{ position: 'relative', borderLeft: '2px solid var(--glass-border)', paddingLeft: '30px' }}>
                {t.list.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={slideInLeft}
                        className="experience-item"
                        style={{ marginBottom: '50px', position: 'relative' }}
                    >
                        {/* Dot on timeline */}
                        <div style={{
                            position: 'absolute',
                            left: '-39px',
                            top: '5px',
                            width: '16px',
                            height: '16px',
                            background: 'var(--accent-pink)',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px var(--accent-pink)'
                        }}></div>

                        <div className="glass-card" style={{ padding: '30px' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{exp.company}</h3>
                            <h4 style={{ color: 'var(--accent-pink)', marginBottom: '15px' }}>{exp.role}</h4>
                            <ul style={{ listStyle: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                                {exp.details.map((detail, idx) => (
                                    <li key={idx} style={{ marginBottom: '5px' }}>{detail}</li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
