import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/motion';

const statsData = [
    { value: '2', label: 'Internships', suffix: '' },
    { value: '4', label: 'Projects', suffix: '+' },
    { value: '10', label: 'Technologies', suffix: '+' }
];

const Stats = () => {
    return (
        <section className="container" style={{ margin: '50px auto' }}>
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                className="glass-card"
                style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    padding: '40px 20px',
                    flexWrap: 'wrap',
                    gap: '30px'
                }}
            >
                {statsData.map((stat, index) => (
                    <motion.div
                        key={index}
                        variants={fadeInUp}
                        style={{ textAlign: 'center' }}
                    >
                        <h3 className="text-gradient" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '5px' }}>
                            {stat.value}{stat.suffix}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', fontWeight: 500 }}>
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Stats;
