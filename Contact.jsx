import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa';
import { fadeInUp } from '../utils/motion';

const Contact = () => {
    const { language } = useLanguage();
    const t = content[language].contact;

    return (
        <section id="contact" className="section-padding container" style={{ paddingBottom: '50px' }}>
            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="section-title text-gradient"
                style={{ marginBottom: '50px', textAlign: 'center' }}
            >
                {t.title}
            </motion.h2>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="glass-card"
                style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}
            >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>

                    {/* Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <h3 style={{ marginBottom: '20px' }}>Get in Touch</h3>

                        <a href={`mailto:${t.email}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ background: 'rgba(255, 77, 166, 0.1)', padding: '10px', borderRadius: '50%' }}>
                                <FaEnvelope style={{ color: 'var(--accent-pink)' }} />
                            </div>
                            {t.email}
                        </a>

                        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ background: 'rgba(255, 77, 166, 0.1)', padding: '10px', borderRadius: '50%' }}>
                                <FaLinkedin style={{ color: 'var(--accent-pink)' }} />
                            </div>
                            {t.linkedIn}
                        </a>

                        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ background: 'rgba(255, 77, 166, 0.1)', padding: '10px', borderRadius: '50%' }}>
                                <FaGithub style={{ color: 'var(--accent-pink)' }} />
                            </div>
                            {t.github}
                        </a>
                    </div>

                    {/* Contact Form */}
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input
                            type="text"
                            placeholder="Name"
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--glass-border)',
                                padding: '12px',
                                borderRadius: '8px',
                                color: 'white'
                            }}
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--glass-border)',
                                padding: '12px',
                                borderRadius: '8px',
                                color: 'white'
                            }}
                        />
                        <textarea
                            placeholder="Message"
                            rows="4"
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--glass-border)',
                                padding: '12px',
                                borderRadius: '8px',
                                color: 'white',
                                resize: 'none'
                            }}
                        ></textarea>
                        <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            {t.submit} <FaPaperPlane />
                        </button>
                    </form>

                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
