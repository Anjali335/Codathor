# Codathor Backend API

Node.js & Express REST API server with Socket.IO for the Codathor platform.

## Features
- **Authentication Routes (`/api/auth`)**: Register, login, and user profile management.
- **Competitions Routes (`/api/competitions`)**: List challenges, details, and code submission.
- **Jobs Routes (`/api/jobs`)**: Job listings and applications.
- **Real-Time WebSockets**: Socket.IO integration for live notifications and updates.
- **Static Frontend Serving**: Seamlessly serves the `frontend/` directory directly on `http://localhost:5000`.

## Directory Structure
```text
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route logic controllers
│   ├── middleware/      # Auth & request validation
│   ├── models/          # Data schemas / models
│   ├── routes/          # Express route definitions
│   └── server.js        # Main server entrypoint
├── .env.example         # Environment template
├── package.json         # Backend dependencies
└── README.md
```

## Setup & Running

```bash
cd backend
npm install
npm run dev
```

Server will run at `http://localhost:5000`.
