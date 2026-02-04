import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css'; // Import custom CSS
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Background from './components/Background';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 2000);

    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div
        className="cursor-dot hidden md:block"
        style={{ left: cursorPosition.x, top: cursorPosition.y }}
      />
      <div
        className="cursor-outline hidden md:block"
        style={{ left: cursorPosition.x - 16, top: cursorPosition.y - 16 }} // Centering logic
      />

      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 bg-black z-[100] flex items-center justify-center"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <motion.div
                className="w-20 h-20 border-4 border-neon-blue border-t-transparent rounded-full mx-auto mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              <motion.h2
                className="text-2xl font-orbitron text-white tracking-widest"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                LOADING SYSTEM
              </motion.h2>
            </div>
          </motion.div>
        ) : (
          <main className="bg-black min-h-screen text-white selection:bg-neon-blue selection:text-white overflow-hidden relative">
            <Background />

            {/* Global Animated Blobs */}
            <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
              <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-neon-purple/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
              <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-neon-cyan/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
              <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-neon-blue/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            <Navbar />
            <div id="home" className="relative z-10"><Hero /></div>
            <div id="about" className="relative z-10"><About /></div>
            <div id="skills" className="relative z-10"><Skills /></div>
            <div id="projects" className="relative z-10"><Projects /></div>
            <div id="achievements" className="relative z-10"><Achievements /></div>
            <div id="contact" className="relative z-10"><Contact /></div>
            <Footer />
          </main>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
