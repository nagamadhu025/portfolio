# Futuristic Personal Portfolio

A modern, high-performance portfolio website built with React, Tailwind CSS, and Framer Motion. Features a cyberpunk aesthetic with neon accents, glassmorphism, and smooth animations.

## 📁 Folder Structure

```
portfolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx          # Main layout component
│   ├── index.css        # Global styles & Tailwind directives
│   └── main.jsx         # Entry point
├── index.html           # HTML template
├── postcss.config.js    # PostCSS configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite configuration
```

## 🚀 Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Locally**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## 🌐 Deployment

### GitHub
1.  Initialize a git repository: `git init`
2.  Add files: `git add .`
3.  Commit: `git commit -m "Initial commit"`
4.  Create a new repository on GitHub.
5.  Link and push:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
    git push -u origin main
    ```

### Netlify
1.  Log in to Netlify and click "Add new site" > "Import from existing project".
2.  Connect to GitHub and select your portfolio repository.
3.  **Build Settings**:
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist`
4.  Click "Deploy site".

### Vercel
1.  Log in to Vercel and click "Add New..." > "Project".
2.  Import your GitHub repository.
3.  Framework Preset should automatically detect "Vite".
4.  Click "Deploy".

## 🛠 Technologies Used
*   **React** - UI Library
*   **Tailwind CSS** - Utility-first CSS
*   **Framer Motion** - Animations
*   **Lucide React** - Icons
*   **Vite** - Build tool

---
Developed by Nagamadhu S
