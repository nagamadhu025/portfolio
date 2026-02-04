import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star } from 'lucide-react';

const Achievements = () => {
    const achievements = [
        { title: 'Hackathon Winner', org: 'Techfest 2024', desc: 'Secured 1st place in National Level Hackathon.' },
        { title: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services', desc: 'Foundational cloud security and infrastructure knowledge.' },
        { title: '5 Star Coder', org: 'HackerRank', desc: 'Achieved 5 stars in Problem Solving on HackerRank.' },
    ];

    return (
        <section className="py-20" id="achievements">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-orbitron font-bold mb-4"><span className="text-neon-green">04.</span> Achievements</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-green to-neon-blue mx-auto rounded-full"></div>
                </motion.div>

                <div className="space-y-6 max-w-4xl mx-auto">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-6 flex items-center gap-6 group hover:bg-white/10"
                        >
                            <div className="bg-neon-green/10 p-4 rounded-full text-neon-green group-hover:scale-110 transition-transform duration-300">
                                <Award size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white group-hover:text-neon-green transition-colors">{item.title}</h3>
                                <p className="text-neon-blue text-sm mb-1">{item.org}</p>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
