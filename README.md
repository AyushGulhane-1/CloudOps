# CloudOps – Cloud Deployment & Incident Management Platform

CloudOps is a MERN-stack web application designed to simplify cloud project management, deployment tracking, and incident monitoring through a centralized dashboard.

The platform provides project management, deployment history, incident tracking, and visual analytics to help users monitor application operations in one place.

---

## Features

### 1. Dashboard
- Centralized operational dashboard.
- Project, deployment, and incident statistics.
- Deployment success analytics.
- Incident severity distribution charts.
- Recent activity overview.

### 2. Project Management
- Create new projects.
- View registered projects.
- Delete existing projects.
- Store project information in MongoDB.

### 3. Deployment Management
- Record new deployments.
- View deployment history.
- Track deployment status.
- Visualize deployment results.

### 4. Incident Management
- Create and manage incidents.
- Track incident severity.
- Update incident status.
- Monitor incident activity.

### 5. Security and Backend
- Helmet security middleware.
- API rate limiting using express-rate-limit.
- Configured CORS for frontend-backend communication.
- Centralized error-handling middleware.
- RESTful API architecture.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| HTTP Client | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| Security | Helmet, CORS, express-rate-limit |
| Development | Git, GitHub, VS Code, Code0 |

---

## Project Architecture

```text
CloudOps/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── projectController.js
│   │   ├── deploymentController.js
│   │   └── incidentController.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   ├── project.js
│   │   ├── deployment.js
│   │   └── incident.js
│   │
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   ├── deploymentRoutes.js
│   │   └── incidentRoutes.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB connection string
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/AyushGulhane-1/CloudOps.git
cd CloudOps
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend development server:

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

`http://localhost:5173`

---

## API Overview

The application provides REST APIs for managing projects, deployments, and incidents.

| Module | HTTP Method | Endpoint | Purpose |
|---|---|---|---|
| Projects | GET | `/api/projects` | Retrieve projects |
| Projects | POST | `/api/projects` | Create a project |
| Projects | DELETE | `/api/projects/:id` | Delete a project |
| Deployments | GET | `/api/deployments` | Retrieve deployments |
| Deployments | POST | `/api/deployments` | Create a deployment |
| Incidents | GET | `/api/incidents` | Retrieve incidents |
| Incidents | POST | `/api/incidents` | Create an incident |
| Incidents | PATCH | `/api/incidents/:id` | Update incident status |

---

## Application Screenshots

Screenshots of the running application are provided below.


### Homepage
![Homepage](screenshots/01-homepage.png)

### Homepage – Additional View
![Homepage](screenshots/02-homepage.png)

### Dashboard
![Dashboard](screenshots/03-dashboard.png)

### Dashboard – Additional View
![Dashboard](screenshots/04-dashboard.png)

### Projects
![Projects](screenshots/05-projects.png)

### Deployments
![Deployments](screenshots/06-deployments.png)

### Incidents
![Incidents](screenshots/07-incidents.png)
---

## Testing and Verification

The following checks were performed during development:

- Frontend production build using `npm run build`.
- Successful transformation of 2,888 frontend modules.
- Backend development server startup using Nodemon.
- Successful MongoDB Atlas connection.
- Project API workflow tested.
- Incident API workflow tested.
- Frontend and backend integration verified during development.

The frontend production build completed successfully. Vite reported a bundle-size advisory for a JavaScript chunk larger than 500 KB; this did not prevent the build from succeeding.

---

## AI-Assisted Development and Code0 Experience

AI-assisted development tools were used to support code analysis, implementation planning, debugging, and technical troubleshooting.

## Code0 AI-Assisted Development Activities

### Activity 1 – Codebase Analysis and Reorganization Planning
- **Task:** Analyze the existing CloudOps MERN application and identify improvements in code organization.
- **How Code0 Helped:** Inspected the project structure and generated a detailed 193-line codebase reorganization plan.
- **Independent Verification:** Reviewed the proposed structure and checked the existing application.
- **Final Outcome:** Obtained a documented refactoring plan without changing the working application.

### Activity 2 – Backend API Review
- **Task:** Review Express.js API routes, controllers, and error-handling logic.
- **How Code0 Helped:** Identify potential issues in API structure, request validation, and error responses.
- **Independent Verification:** Test the relevant API endpoints and inspect their HTTP responses.
- **Final Outcome:** Document verified findings and any improvements made.

### Activity 3 – Frontend Code Quality Review
- **Task:** Review the React frontend for maintainability and component organization.
- **How Code0 Helped:** Identify opportunities to improve component structure, state management, and reusable code.
- **Independent Verification:** Run the frontend and verify that existing pages and functionality continue working.
- **Final Outcome:** Document verified code-quality improvements.

### Activity 4 – Application Testing and Bug Analysis
- **Task:** Analyze the application's main workflows and identify potential bugs.
- **How Code0 Helped:** Review project management, deployment tracking, and incident management workflows.
- **Independent Verification:** Manually test the relevant workflows and verify API responses and database operations.
- **Final Outcome:** Document discovered issues, fixes, and testing results.

AI-generated suggestions were reviewed rather than blindly accepted. Application behavior and important implementation decisions were independently checked during development.

---

## Future Improvements

- Authentication and role-based access control.
- Advanced deployment monitoring.
- Detailed incident resolution notes.
- Deployment automation and CI/CD integration.
- Advanced filtering and reporting.
- Improved analytics and operational insights.

---

## Repository

**GitHub:** https://github.com/AyushGulhane-1/CloudOps

---

## Author

**Ayush Gulhane**

Software Developer Internship Assessment Project

Built using the MERN stack.