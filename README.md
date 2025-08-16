# To-Do Application

A simple full-stack To-Do list application built with **React** (frontend) and **Node.js with Express** (backend).  
It allows users to:

- Add new tasks
- Mark tasks as completed
- Delete tasks
- View all tasks in a clean, responsive UI
- Persistent updates in the backend (in-memory storage)
- Responsive UI built with React
- RESTful API built with Express
- Axios used for frontend-backend communication



## Project Structure

To_Do_Application/
│
├── To_Do_App_Frontend/ # React Frontend
│ ├── public/
│ ├── src/
│ ├── package.json
│ └── ...
│
├── To_Do_App_Backend/ # Node.js with Express Backend
│ ├── index.js
│ ├── package.json
│ └── ...
│
└── README.md


---

## Features

- **React Frontend** for interactive UI
- **Express Backend API** with REST endpoints
- **Task management** (add, toggle, delete)
- **In-memory storage** (easy to run without database setup)
- **Axios** for frontend-backend communication

---

## Prerequisites

Before running this application, make sure you have installed:

- **Node.js** (v14+ recommended) → [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

---

## Installation & Setup


Follow these steps to run the project locally:

### 1️ Clone the repository
```bash
git clone <repository-url>
cd To_Do_Application

### 2 Installation & Setup
cd To_Do_App_Backend
npm install

### 3 Start the Backend Server
node index.js

The backend will run on:    http://localhost:5000

### 4 Install Frontend Dependencies:

Open a new terminal (keep backend running):

cd ../To_Do_App_Frontend
npm install

### 5 Start the Frontend App
npm start

The frontend will run on:   http://localhost:3000



PI Endpoints (Backend)

Base URL: http://localhost:5000/api/todos

Method	   Endpoint	   Description
GET	          /	       Fetch all todos
POST	      /	       Add a new todo
PUT	          /:id	   Toggle todo completion
DELETE	      /:id	   Delete a todo



Usage

Start the backend server (port 5000)
Start the frontend app (port 3000)
Open http://localhost:3000 in your browser
Add tasks, toggle them as completed, or delete them
Changes will reflect immediately




Troubleshooting & Tips

CORS errors → Ensure backend (http://localhost:5000) is running before frontend.

Port conflicts → Change frontend port in package.json if 3000 is already in use.

Data resets on refresh → Backend uses in-memory storage; all todos reset on server restart.












