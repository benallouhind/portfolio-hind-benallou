import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { content } from '../data/content';
import { motion } from 'framer-motion';
import { FaJava, FaJs, FaPython, FaDatabase, FaReact, FaHtml5, FaCss3, FaNodeJs, FaDocker, FaLinux, FaGitAlt, FaChartBar, FaServer } from 'react-icons/fa';
import { SiSpringboot, SiHibernate, SiDotnet, SiPostgresql, SiMysql, SiMongodb } from 'react-icons/si';
import { fadeInUp, staggerContainer, scaleIn } from '../utils/motion';

const iconMap = {
    "Java": <FaJava />,
    "JavaScript": <FaJs />,
    "Python": <FaPython />,
    "SQL": <FaDatabase />,
    "React.js": <FaReact />,
    "HTML5": <FaHtml5 />,
    "CSS3": <FaCss3 />,
    "Spring Boot": <SiSpringboot />,
    "Hibernate": <SiHibernate />,
    "JPA": <FaDatabase />,
    ".NET": <SiDotnet />,
    "Power BI": <FaChartBar />,
    "Data Warehouse": <FaDatabase />,
    "Data Mining": <FaDatabase />,
    "Machine Learning basics": <FaPython />,
    "PostgreSQL": <SiPostgresql />,
    "MySQL": <SiMysql />,
    "SQL Server": <FaServer />,
    "MongoDB": <SiMongodb />,
    "Git": <FaGitAlt />,
    "Linux": <FaLinux />,
    "Scrum": <FaDatabase />,
    "UML": <FaDatabase />
};

const Skills = () => {
    const { language } = useLanguage();
    const t = content[language].skills;

    const skillsData = {
        [t.categories.programming]: ["Java", "JavaScript", "Python", "SQL"],
        [t.categories.frontend]: ["React.js", "HTML5", "CSS3"],
        [t.categories.backend]: ["Spring Boot", "Hibernate", "JPA", ".NET"],
        [t.categories.data]: ["Power BI", "Data Warehouse", "Data Mining", "Machine Learning basics"],
        [t.categories.db]: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"],
        [t.categories.tools]: ["Git", "Linux", "Scrum", "UML"]
    };

    return (
        <section id="skills" className="section-padding container">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
            >
                <motion.h2 variants={fadeInUp} className="section-title text-gradient" style={{ marginBottom: '50px' }}>{t.title}</motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {Object.entries(skillsData).map(([category, items], index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="glass-card"
                            style={{ padding: '30px' }}
                        >
                            <h3 style={{ marginBottom: '20px', color: 'var(--accent-pink)' }}>{category}</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                                {items.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={scaleIn}
                                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            background: 'rgba(255,255,255,0.05)',
                                            padding: '8px 12px',
                                            borderRadius: '8px',
                                            fontSize: '0.9rem',
                                            cursor: 'default',
                                            transition: 'background-color 0.3s'
                                        }}
                                    >
                                        <span style={{ color: 'var(--accent-purple)', fontSize: '1.2rem' }}>
                                            {iconMap[item] || <FaDatabase />}
                                        </span>
                                        {item}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
