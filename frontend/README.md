# Codathor Frontend

This directory contains the user interface and client-side logic for the Codathor platform.

## Directory Structure

```text
frontend/
├── assets/          # Static vector graphics and imagery
│   ├── new.svg
│   ├── ssscribble.svg
│   └── vector.svg
├── css/             # Stylesheets
│   ├── comp.css     # Competition styles
│   ├── style.css    # Coding modules styles
│   ├── styles.css   # Main landing page styles
│   └── styless.css  # Utility and helper styles
├── js/              # Client-side JavaScript
│   ├── auth.js          # Authentication state and login modal
│   ├── code.js          # Interactive coding tutorials
│   ├── comp.js          # Competition data & logic
│   ├── competitions.js  # Competitions API connector
│   ├── main.js          # Navigation, word animations, mobile drawer
│   └── notifications.js # Real-time notification badge
├── 1code.html       # Learn to Code modules
├── competitions.html# Coding competitions
├── index.html       # Main landing page
├── job.html         # Job & Internship portal
├── new.html         # Interactive notes
├── projects.html    # Project showcase
├── road4.html       # Roadmaps & Preparation hub
└── package.json
```

## Running the Frontend

### Method 1: Directly in Browser
Double-click `index.html` to open it in Google Chrome or any browser.

### Method 2: Live Server (VS Code Extension)
Right-click `index.html` and choose **Open with Live Server**.

### Method 3: Using npm / npx
```bash
cd frontend
npm start
```
