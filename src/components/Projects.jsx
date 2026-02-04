import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
    {
        title: 'Vehicle Parking System',
        description: 'A comprehensive management system for vehicle parking, tracking entries, exits, and billing securely.',
        tags: ['Java', 'MySQL', 'Swing'],
        link: '#',
        github: 'https://github.com/Nagz005/Number-plate-detection-'
    },
    {
        title: 'Task Dashboard',
        description: 'An interactive productivity dashboard handling task tracking, analytics, and user progress.',
        tags: ['React', 'Chart.js', 'Tailwind'],
        link: '#',
        github: 'https://github.com/Nagz005/FULL-STACK'
    },
    {
        title: 'Calculator',
        description: 'Simple calculator',
        tags: ['js', 'html', 'css'],
        link: '#',
        github: 'https://github.com/Nagz005/calculator'

    },
    {
        title: 'Portfolio Website',
        description: 'Futuristic portfolio with React and Three.js elements.',
        tags: ['React', 'Framer Motion', 'Vite'],
        link: '#',
        github: 'https://github.com/Nagz005/portfolio'
    },
    {
        title: 'E-Commerce Platform',
        description: 'Full stack shopping platform with cart and payment integration.',
        tags: ['MERN', 'Redux', 'Stripe'],
        link: '#',
        github: 'https://github.com/Nagz005/Bestshop'
    }
];

const Projects = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === 'left' ? -400 : 400;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="py-20 relative bg-black/40" id="projects">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 flex items-end gap-4"
                >
                    <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white">Featured Projects</h2>
                    <span className="text-neon-blue font-bold text-sm mb-2 uppercase tracking-widest">Explore All</span>
                </motion.div>

                <div className="relative group">
                    {/* Scroll Buttons */}
                    <button
                        onClick={() => scroll('left')}
                        className="absolute left-0 top-0 bottom-0 z-20 bg-black/50 hover:bg-black/80 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <ChevronLeft size={40} className="text-white" />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="absolute right-0 top-0 bottom-0 z-20 bg-black/50 hover:bg-black/80 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <ChevronRight size={40} className="text-white" />
                    </button>

                    {/* Carousel */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto pb-10 scrollbar-hide snap-x snap-mandatory px-4"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className="min-w-[300px] md:min-w-[400px] snap-center aspect-video relative rounded-lg overflow-hidden cursor-pointer group/card border border-white/10"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.05, zIndex: 10, borderColor: '#E50914' }}
                            >

                                <div className="w-full h-full bg-gradient-to-br from-[#141414] to-[#0a0a0a] p-6 flex flex-col justify-between border border-white/10 group-hover/card:border-neon-blue transition-colors duration-300">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2 group-hover/card:text-neon-blue transition-colors">{project.title}</h3>
                                        <p className="text-gray-400 text-sm mb-4 line-clamp-3 group-hover/card:text-gray-300">{project.description}</p>
                                    </div>

                                    <div>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="text-xs font-bold text-neon-blue bg-neon-blue/10 px-2 py-1 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4">
                                            <a href={project.github} className="flex items-center gap-2 text-sm font-bold text-white hover:text-neon-blue transition-colors">
                                                <Github size={18} /> Code
                                            </a>
                                            <a href={project.link} className="flex items-center gap-2 text-sm font-bold text-white hover:text-neon-blue transition-colors">
                                                <ExternalLink size={18} /> Demo
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
