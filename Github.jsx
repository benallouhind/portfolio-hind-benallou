import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/motion';

const Github = () => {
    // Generate fake contribution data for visual effect
    // Reduced length slightly for better mobile performance if needed, but 150 is fine
    const days = Array.from({ length: 150 }, () => Math.floor(Math.random() * 4));

    const getColor = (level) => {
        switch (level) {
            case 0: return 'rgba(255,255,255,0.05)';
            case 1: return 'rgba(255, 77, 166, 0.2)';
            case 2: return 'rgba(255, 77, 166, 0.5)';
            case 3: return 'rgba(255, 77, 166, 0.8)';
            default: return 'rgba(255,255,255,0.05)';
        }
    };

    return (
        <section id="github" className="section-padding container">
            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="section-title text-gradient"
                style={{ marginBottom: '50px', textAlign: 'center' }}
            >
                GitHub Activity
            </motion.h2>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="glass-card"
                style={{
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '20px'
                }}
            >
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(15px, 1fr))',
                    gap: '4px',
                    width: '100%',
                    maxWidth: '800px'
                }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', justifyContent: 'center' }}>
                        {days.map((level, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.005 }}
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: getColor(level),
                                    borderRadius: '2px'
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>250+ Contributions in the last year</h3>
                    <a href="https://github.com/benallou-hind" target="_blank" className="btn-outline">
                        View GitHub Profile
                    </a>
                </div>
            </motion.div>
        </section>
    );
};

export default Github;
