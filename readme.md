# Codathor 💻

Live demo: [https://codathorweb.netlify.app/](https://codathorweb.netlify.app/)

**Codathor** is a web-based platform for coding enthusiasts to explore programming challenges, job prep resources, and learning paths — all in one place.

---

## 📁 Clean Architecture & Folder Structure

The project is segregated into two clean, independent parts: **Frontend** and **Backend**.

```text
Codathor/
├── frontend/                     # Client-side web application
│   ├── assets/                   # Vector graphics and icons
│   │   ├── new.svg
│   │   ├── ssscribble.svg
│   │   └── vector.svg
│   ├── css/                      # Stylesheets
│   │   ├── comp.css
│   │   ├── style.css
│   │   ├── styles.css
│   │   └── styless.css
│   ├── js/                       # Client-side scripts
│   │   ├── auth.js               # Login / authentication UI
│   │   ├── code.js               # Interactive code tutorial logic
│   │   ├── comp.js               # Competition data & timers
│   │   ├── competitions.js       # Competitions API client
│   │   ├── main.js               # Navigation & animations
│   │   └── notifications.js      # Real-time notification badges
│   ├── 1code.html                # Learn to Code modules
│   ├── competitions.html         # Code-Quest Competitions
│   ├── index.html                # Main landing page
│   ├── job.html                  # Jobs & Internships portal
│   ├── new.html                  # Interactive notes
│   ├── projects.html             # Project showcase (clean URL)
│   ├── road4.html                # Roadmaps & Prep hub
│   ├── package.json
│   └── README.md
│
├── backend/                      # Server-side REST API & WebSockets
│   ├── src/
│   │   ├── config/               # Database configuration
│   │   │   └── db.js
│   │   ├── controllers/          # Business logic
│   │   │   ├── auth.controller.js
│   │   │   ├── competition.controller.js
│   │   │   └── job.controller.js
│   │   ├── middleware/           # Auth validation
│   │   │   └── auth.middleware.js
│   │   ├── models/               # Data models
│   │   │   ├── User.js
│   │   │   ├── Competition.js
│   │   │   └── Job.js
│   │   ├── routes/               # API endpoints
│   │   │   ├── auth.routes.js
│   │   │   ├── competition.routes.js
│   │   │   └── job.routes.js
│   │   └── server.js             # Express & Socket.IO server
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── .gitignore                    # Git ignore file
├── package.json                  # Root orchestration scripts
└── README.md
```

---

## 🚀 Getting Started

### 1. View Frontend Directly
Open [frontend/index.html](file:///d:/personal/projects/Codathor/frontend/index.html) in your browser or use the **Live Server** VS Code extension.

### 2. Run Full-Stack Server
To start the backend server (which also serves the frontend):
```bash
# In the root directory
npm start
```
Then visit:
- **Web App:** [http://localhost:5000](http://localhost:5000)
- **API Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)
