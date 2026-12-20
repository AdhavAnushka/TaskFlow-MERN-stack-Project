# TaskFlow — MERN Task Manager

TaskFlow is a responsive task-management application built with MongoDB, Express, React, and Node.js. It provides a simple workspace to create, organise, search, update, and delete tasks.

## Features

- Create, read, update, and delete tasks (CRUD).
- Track task status: Pending, In Progress, and Completed.
- Set priority: Low, Medium, and High.
- Add an optional description and due date.
- Search tasks by title or description.
- Filter tasks by status.
- View live task counts on the dashboard.
- Responsive layout for desktop and mobile screens.
- Backend validation and centralised error handling.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| HTTP client | Axios |
| Icons | Lucide React |

## Requirements

- Node.js 18.18+ (a current LTS release is recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup

1. Clone or download this repository.
2. Open a terminal in the project root (`TaskFlow`).
3. Install the root development dependency and both app dependencies:

   ```bash
   npm install
   npm run install:all
   ```

4. Create `backend/.env` by copying `backend/.env.example`.
5. Set `MONGODB_URI` in `backend/.env`. For a local MongoDB server, the example value is:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
   ```

   For MongoDB Atlas, replace it with your own connection string. Do not share or commit database credentials.

6. (Optional) Create `frontend/.env` from `frontend/.env.example` if the API is not running at `http://localhost:5000/api`.
7. Start both applications from the root folder:

   ```bash
   npm run dev
   ```

8. Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The API runs at `http://localhost:5000`.

### Run services separately

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend, in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | List tasks; supports `status`, `priority`, and `search` query parameters |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update one or more task fields |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/health` | Check API health |

### Example task body

```json
{
  "title": "Prepare project presentation",
  "description": "Finish the slides and review the demo.",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-25"
}
```

## Suggested manual test checklist

- [ ] API health endpoint returns `{ "status": "ok" }`.
- [ ] Create a task with a valid title.
- [ ] Verify the task appears after refreshing the page.
- [ ] Edit the title, description, priority, and status.
- [ ] Change status using the circle button on a task.
- [ ] Search for a task by title and description.
- [ ] Filter tasks by each status.
- [ ] Delete a task and confirm it disappears.
- [ ] Try submitting a title shorter than two characters and confirm validation appears.
- [ ] Check the layout at desktop and mobile widths.

## Project structure

```text
TaskFlow/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/taskController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Task.js
│   │   ├── routes/taskRoutes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/TaskCard.jsx
│   │   ├── components/TaskForm.jsx
│   │   ├── services/taskApi.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Security and configuration notes

- Keep `backend/.env` and any real database credentials private.
- The `.gitignore` excludes `.env` files and `node_modules`.
- Configure `CLIENT_URL` in the backend environment if the frontend is deployed to another origin.
- This project is a learning/demo application. Authentication, user accounts, and role-based access control are not included.

## Code0 activity documentation

If Code0 usage is part of the assignment, use the extension on the real project and record only activities you actually perform. A useful activity log can include: understanding the project structure, reviewing the task API, checking the Mongoose model, reviewing the React task form, and investigating a real bug. For each activity, note the date, prompt/action, suggestion reviewed, changes accepted, and how you tested the result. Do not claim that the extension was used unless you used it.





## Screenshots

### TaskFlow Dashboard

![TaskFlow Dashboard](Screenshots/taskflow-dashboard.png)  




Author

Name: Anushka Adhav

College: Dr. Vithalrao Vikhe Patil College of Engineering, Ahmednagar

Contact: anushkaadhav05@gmail.com