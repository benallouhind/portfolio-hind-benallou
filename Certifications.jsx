import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '../utils/motion';

const Certifications = () => {
    const { language } = useLanguage();
    const t = content[language].certifications;

    return (
        <section id="certifications" className="section-padding container">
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

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}
            >
                {t.list.map((cert, index) => (
                    <motion.div
                        key={index}
                        variants={fadeInUp}
                        whileHover={{ scale: 1.02 }}
                        className="glass-card"
                        style={{
                            padding: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            borderLeft: '4px solid var(--accent-purple)'
                        }}
                    >
                        <FaCertificate style={{ fontSize: '1.5rem', color: 'var(--accent-purple)', flexShrink: 0 }} />
                        <span style={{ fontSize: '1rem', fontWeight: 500 }}>{cert}</span>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Certifications;
