import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Calendar } from 'lucide-react';

const About = () => {
    return (
        <section className="py-20 bg-black/20" id="about">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-orbitron font-bold mb-4"><span className="text-neon-blue">01.</span> About Me</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-blue mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 rounded-full -mr-16 -mt-16 blur-xl group-hover:bg-neon-purple/20 transition-all"></div>
                        <User className="w-12 h-12 text-neon-cyan mb-6" />
                        <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            I am an aspiring software developer and AI & Data Science student.
                            My passion lies in building futuristic, high-performance web applications and solving complex problems through code.
                            I thrive on learning new technologies and pushing the boundaries of possible.
                        </p>
                        <div className="flex gap-4">
                            <div className="text-center">
                                <h4 className="text-2xl font-bold text-neon-blue">3+</h4>
                                <p className="text-xs text-gray-400">Projects</p>
                            </div>
                            <div className="text-center border-l border-white/10 pl-4">
                                <h4 className="text-2xl font-bold text-neon-purple">Study</h4>
                                <p className="text-xs text-gray-400">AI & DS</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Education Timeline */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron font-bold mb-6 flex items-center gap-2"><Code className="text-neon-pink" /> Education</h3>

                        {[
                            { id: 1, year: '2022-2026 ', degree: 'Degree - B.Tech in AI & Data Science', school: 'Bannari Amman Institute of Technology' },
                            { id: 2, year: '2020 - 2022', degree: '12th-89.83%', school: 'Sri Vinayaga Matriculation Higher Secondary School Namakkal' },
                            { id: 3, year: '2019 - 2020', degree: '10th-98.8%', school: 'IVDP Nethaji Matriculation School Hosur ' }

                        ].map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.2 }}
                                className="flex gap-4 items-start"
                            >
                                <div className="w-12 h-12 mt-1 bg-white/5 rounded-full flex items-center justify-center border border-neon-blue/30 shrink-0">
                                    <Calendar className="w-5 h-5 text-neon-blue" />
                                </div>
                                <div className="glass-card p-4 w-full">
                                    <span className="text-neon-pink text-sm font-bold">{item.year}</span>
                                    <h4 className="text-xl font-bold mt-1">{item.degree}</h4>
                                    <p className="text-gray-400 text-sm">{item.school}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
