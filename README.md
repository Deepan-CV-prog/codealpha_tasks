# CodeAlpha Tasks

A collection of full-stack web development projects completed as part of the **CodeAlpha Internship Program – November 2026**.

## Projects

### 1. LinkLite – URL Shortener

A full-stack URL shortening application that converts long URLs into short, shareable links and tracks link activity.

**Features**
- Create shortened URLs.
- Redirect users to original URLs.
- Track link clicks.
- View URL analytics.
- Copy shortened links.
- Delete shortened URLs.

**Tech Stack**
- Frontend: React.js, Vite
- Backend: Node.js, Express.js
- Database: MongoDB Atlas

### 2. EventEase – Event Registration System

A full-stack event management application that allows users to explore events, register for them and manage their registrations.

**Features**
- Create, view, update and delete events.
- Display event details, dates and venues.
- Register participants for events.
- Prevent duplicate active registrations.
- Track event capacity and available seats.
- Search registrations using email.
- Cancel event registrations.
- Admin dashboard to manage events and view registrations.

**Tech Stack**
- Frontend: React.js, Vite
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Libraries: Axios, React Router, Mongoose

## Repository Structure

```text
codealpha_tasks/
│
├── backend/                         # LinkLite backend
├── frontend/                        # LinkLite frontend
│
├── Task_2_Event_Registration_System/
│   ├── backend/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── server.js
│   │   └── package.json
│   │
│   └── frontend/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   └── services/
│       └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Requirements

- Node.js and npm
- MongoDB Atlas account or MongoDB connection
- Git

### Running EventEase

**1. Clone the repository**

```bash
git clone https://github.com/Deepan-CV-prog/codealpha_tasks.git
cd codealpha_tasks
```

**2. Configure the backend**

```bash
cd Task_2_Event_Registration_System/backend
npm install
```

Create a `.env` file:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

**3. Start the backend**

```bash
npm run dev
```

**4. Start the frontend in another terminal**

```bash
cd Task_2_Event_Registration_System/frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Running LinkLite

Navigate to the root-level `backend` and `frontend` folders, install their dependencies, configure the backend environment variables using the provided `.env.example`, and start each application using its configured npm scripts.

## Internship Information

**Program:** CodeAlpha Internship  
**Batch:** November 2026  
**Repository:** [codealpha_tasks](https://github.com/Deepan-CV-prog/codealpha_tasks)

---

Developed as part of the CodeAlpha Full Stack Development Internship.
