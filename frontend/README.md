# AlumNet 3D Story UI (frontend)

This folder contains a Vite-based frontend demonstrating a modular 3D storytelling UI using Three.js and GSAP.

Quick start

1. Make sure the backend is running (from the project root):

```powershell
cd backend
npm install
npm run dev
```

2. Run frontend (new shell):

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

What this demo includes
- A full-screen Three.js canvas with three modular chapters (Connect, Inspire, Give Back).
- GSAP ScrollTrigger-driven chapter switching.
- A floating "Enter Alumnet" button that triggers a camera fly-through into chapter 1.
- An accessible floating login panel that POSTs to the local Express backend `/api/auth/login` and stores a JWT in localStorage.
- Lazy-ish modules (scene modules are instantiated by the SceneManager) and low-poly shapes for performance.

Notes
- The project is intentionally minimal and meant as a scaffold. Replace placeholder geometry with compressed models/textures for production.
- The app expects a backend at `http://localhost:4000` (you can override with `VITE_API_BASE` env variable).

Accessibility
- Keyboard-focusable controls, ARIA roles for dialog and application, and accessible error messaging on login.

Next steps
- Add real low-poly models and Draco-compressed assets.
- Improve scene transitions and add detailed animations per chapter.
- Add tests and CI.
