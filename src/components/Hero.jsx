import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Magnetic from './ui/Magnetic';

const Hero = () => {
    // Staggered text animation variants
    const sentence = "Nagamadhu S";
    const letterVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Effect - Moved to Global App.jsx */}

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <h2 className="text-neon-cyan text-xl md:text-2xl font-orbitron mb-4 tracking-wider">HELLO , I'M</h2>

                    <motion.h1
                        className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-200 mb-6 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] tracking-tight flex justify-center gap-2 flex-wrap"
                        initial="hidden"
                        animate="visible"
                        transition={{ staggerChildren: 0.1, delayChildren: 0.5 }}
                    >
                        {sentence.split("").map((char, index) => (
                            <motion.span key={index} variants={letterVariants}>
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </motion.h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-2xl md:text-4xl text-neon-blue font-bold mb-10 h-20 items-center justify-center flex"
                >
                    <span className="mr-3 text-white">I am a</span>
                    <TypeAnimation
                        sequence={[
                            'AI & Data Science Student',
                            2000,
                            'Web Developer',
                            2000,
                            'Programmer',
                            2000,
                            'Tech Enthusiast',
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        className="text-neon-blue drop-shadow-[0_0_10px_rgba(229,9,20,0.8)]"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2, type: "spring" }}
                    className="flex flex-col md:flex-row gap-8 justify-center items-center"
                >
                    <Magnetic>
                        <a href="#projects" className="btn-primary flex items-center gap-3 text-lg px-8 py-4">
                            View Projects <ArrowRight size={22} />
                        </a>
                    </Magnetic>
                    <Magnetic>
                        <a href="#contact" className="btn-outline text-lg px-8 py-4">
                            Contact Me
                        </a>
                    </Magnetic>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5 }}
                    className="mt-20 flex gap-8 justify-center"
                >
                    <SocialIcon Icon={Github} href="https://github.com/Nagz005" color="hover:text-neon-blue hover:border-neon-blue hover:shadow-[0_0_20px_rgba(229,9,20,0.5)]" />
                    <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/nagamadhu/" color="hover:text-white hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
                    <SocialIcon Icon={Mail} href="mailto:nagamadhu025@gmail.comhttps://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSBncKqgrhjMlMrGJfvhjBwfRLnkQxxlMqGsGXGwmshcjJLnShNkZDWgHGVvRxwFjFhqZJvV" color="hover:text-neon-blue hover:border-neon-blue hover:shadow-[0_0_20px_rgba(229,9,20,0.5)]" />
                </motion.div>
            </div>

            {/* Grid Background - Reduced opacity as we have particles now */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 z-0 pointer-events-none"></div>
        </section>
    );
};

const SocialIcon = ({ Icon, href, color }) => (
    <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`bg-white/5 p-4 rounded-full border border-white/10 transition-all duration-300 hover:scale-110 hover:-translate-y-2 ${color}`}
    >
        <Icon size={28} />
    </a>
);

export default Hero;
