/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neon: {
                    blue: '#E50914',   // Primary Red
                    purple: '#831010', // Dark Red
                    cyan: '#FFFFFF',   // White
                    pink: '#B81D24',   // Secondary Red
                    green: '#FF0000',  // Bright Red
                    dark: '#000000',   // Pure Black
                },
                glass: {
                    DEFAULT: 'rgba(0, 0, 0, 0.7)',
                    hover: 'rgba(20, 20, 20, 0.9)',
                }
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                orbitron: ['Space Grotesk', 'sans-serif'],
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'float': 'float 3s ease-in-out infinite',
                'blob': 'blob 7s infinite',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px #E50914, 0 0 10px #E50914' },
                    '100%': { boxShadow: '0 0 20px #831010, 0 0 40px #831010' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
