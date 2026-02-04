import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '../utils/motion';

// Import images
import salesBiImg from '../assets/images/project_screenshot_sales_bi_1770176343459.png';
import shippingImg from '../assets/images/project_screenshot_shipping_1770176360061.png';
import elearningImg from '../assets/images/project_screenshot_elearning_1770176375311.png';
const pyGameImg = "https://via.placeholder.com/600x400/0b0b0f/ff4da6?text=Python+Game";

const projectImages = [salesBiImg, shippingImg, elearningImg, pyGameImg];

const Projects = () => {
    const { language } = useLanguage();
    const t = content[language].projects;

    return (
        <section id="projects" className="section-padding container">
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
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}
            >
                {t.list.map((project, index) => (
                    <motion.div
                        key={index}
                        variants={fadeInUp}
                        whileHover={{ y: -10 }}
                        className="glass-card"
                        style={{
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            padding: 0
                        }}
                    >
                        <div style={{ height: '200px', overflow: 'hidden' }}>
                            <img
                                src={projectImages[index]}
                                alt={project.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                            />
                        </div>

                        <div style={{ padding: '30px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{project.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{project.desc}</p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                                    {project.tech.map((tech, idx) => (
                                        <span key={idx} style={{
                                            fontSize: '0.85rem',
                                            color: 'var(--accent-pink)',
                                            background: 'rgba(255, 77, 166, 0.1)',
                                            padding: '4px 8px',
                                            borderRadius: '4px'
                                        }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-primary)' }}>
                                    <FaGithub /> Code
                                </a>
                                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-primary)' }}>
                                    <FaExternalLinkAlt /> Demo
                                </a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Projects;
