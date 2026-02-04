import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJava, FaPython, FaNodeJs, FaHtml5, FaCss3Alt, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiCplusplus, SiTailwindcss, SiJavascript, SiMysql, SiMongodb, SiExpress } from 'react-icons/si';

const Skills = () => {
    const skills = [
        { name: 'React', icon: FaReact, color: '#61DAFB' },
        { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Java', icon: FaJava, color: '#f89820' },
        { name: 'Python', icon: FaPython, color: '#3776AB' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
        { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
        { name: 'Tailwind', icon: SiTailwindcss, color: '#38B2AC' },
        { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
        { name: 'Git', icon: FaGitAlt, color: '#F05032' },

    ];

    return (
        <section className="py-20 relative" id="skills">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-orbitron font-bold mb-4">
                        <span className="text-neon-cyan">02.</span> Technical <span className="text-neon-purple">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-4 max-w-xl mx-auto">

                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.1,
                                rotate: 5,
                                boxShadow: `0 0 20px ${skill.color}`
                            }}
                            className="glass-card p-6 flex flex-col items-center justify-center gap-4 cursor-pointer group relative overflow-hidden"
                            style={{ border: `1px solid ${skill.color}40` }}
                        >
                            {/* Background Glow on Hover */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                                style={{ backgroundColor: skill.color }}
                            />

                            <skill.icon
                                className="text-5xl transition-all duration-300 group-hover:animate-bounce"
                                style={{ color: skill.color }}
                            />

                            <h3 className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors">
                                {skill.name}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
