# Zahidul Islam - Personal Portfolio Website

A modern, minimalist, and fully responsive personal portfolio website built with **React.js** and **Vite** for a Computer Science & Engineering (CSE) undergraduate student at Metropolitan University, Sylhet.

---

## 🚀 How to Run the Project Locally

Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### 1. Open Terminal / Command Prompt
Open PowerShell, Command Prompt, or VS Code terminal in this project directory:
```bash
cd c:\Users\88016\Documents\Zahidul.portfolio
```

### 2. Install Dependencies (if not already installed)
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to:
**`http://localhost:3000`**

### 4. Build for Production
To generate an optimized production build:
```bash
npm run build
```

---

## 📁 Project Architecture & Components

```
Zahidul.portfolio/
├── index.html                  # HTML entry point (Inter font & initial favicon)
├── vite.config.js              # Vite bundler configuration
├── package.json                # Project dependencies and npm scripts
└── src/
    ├── main.jsx                # React root mount point (React.StrictMode)
    ├── App.jsx                 # Main layout assembling all sections
    ├── index.css               # Central stylesheet (CSS variables, responsive media queries)
    └── components/
        ├── Navbar.jsx          # Header navigation, smooth scrolling & mobile menu
        ├── Hero.jsx            # Hero banner, CSE 59 badge, "ZI" avatar, action buttons
        ├── About.jsx           # Biography, core interests tags, quick information card
        ├── Skills.jsx          # Categorized skills with honest status badges
        ├── Projects.jsx        # Project cards with status tags & detail modal launcher
        ├── ProjectModal.jsx    # Accessible modal dialog for project deep-dives
        ├── Education.jsx       # Academic timeline card for Metropolitan University
        ├── LearningGoals.jsx   # "Currently Learning" roadmap section
        ├── Contact.jsx         # Contact methods & frontend demo contact form
        ├── Footer.jsx          # Copyright notice & "Back to Top" smooth scroll
        └── Icons.jsx           # Lightweight, zero-dependency SVG icon components
```

---

## ✏️ How to Customize Your Portfolio

### 1. Update Contact Information
Open `src/components/Contact.jsx` and replace the placeholders:
- Email: Replace `'[ADD_YOUR_EMAIL]'` with your real email (e.g. `'zahidul@example.com'`).
- GitHub: Replace `'[ADD_YOUR_GITHUB_PROFILE_URL]'` with your link (e.g. `'https://github.com/yourusername'`).
- LinkedIn: Replace `'[ADD_YOUR_LINKEDIN_PROFILE_URL]'` with your link (e.g. `'https://linkedin.com/in/yourprofile'`).

### 2. Add or Edit Projects
Open `src/components/Projects.jsx` and modify the `projectsData` array. You can adjust:
- `title`, `description`, `status` (`'In Progress'`, `'Completed'`, `'Learning'`, `'Planned'`)
- `technologies` array
- `extendedDetails` and `highlights`

### 3. Update Skills
Open `src/components/Skills.jsx` and add new skills inside the `skillCategories` array. You can set status to `'Known'`, `'Learning'`, or `'Academic'`.

### 4. Change Colors and Theme
Open `src/index.css`. At the very top, modify the CSS variables under `:root`:
- `--accent`: Change `#2563eb` to your preferred brand blue or accent color.
- `--text-main`: Heading font color.
- `--bg-primary`: Background color.

---

## 🎓 Viva Questions & Answers (University Evaluation)

1. **Why did you use React.js instead of plain HTML/CSS?**
   - *Answer:* React allows breaking the UI into modular, reusable components (like `Navbar`, `Projects`, `Skills`). It manages dynamic state cleanly (such as the mobile menu toggle, project detail modals, and active navigation indicators) without spaghetti DOM manipulation.

2. **What is the purpose of `useState` in your project?**
   - *Answer:* `useState` is a React Hook that lets functional components store and update local state. For example:
     - In `Navbar.jsx`: `isMenuOpen` tracks whether the mobile navigation is open or closed.
     - In `Projects.jsx`: `selectedProject` tracks which project modal is currently open.
     - In `Contact.jsx`: `formData` stores the input text typed by the user.

3. **What is `useEffect` used for?**
   - *Answer:* `useEffect` handles side-effects in functional components. In `Navbar.jsx`, it listens to window scroll events to detect which section is currently in view and adds a box-shadow to the header. In `ProjectModal.jsx`, it listens for the `Escape` key to close the modal and prevents background scrolling.

4. **How does smooth scrolling work?**
   - *Answer:* We assign semantic IDs to sections (`#home`, `#about`, `#skills`, etc.) and call `element.scrollIntoView({ behavior: 'smooth' })` when a navigation link is clicked, along with `scroll-behavior: smooth` in CSS.

5. **How is the website made responsive?**
   - *Answer:* Through CSS Flexbox, CSS Grid (`grid-template-columns: repeat(auto-fit, minmax(...))`), and media queries (`@media (max-width: 1024px)`, `@media (max-width: 768px)`, `@media (max-width: 480px)`). The navigation automatically transforms into a mobile drawer menu on smaller screens.
