Code Zero Activity Documentation

Project: TaskFlow – MERN Task Management System

Date: 20 December 2026

Activity 1: Understand the Project Structure

- Action: Used Code Zero to understand the MERN project architecture and trace the API request flow.
- Files reviewed:
  - backend/src/server.js
  - frontend/src/App.jsx
  - frontend/src/services/taskApi.js
- Findings: Understood how React communicates with Axios, Express routes, controllers, Mongoose models, and MongoDB.
- Architecture: Frontend → Axios Service → Express Routes → Controllers → Mongoose Model → MongoDB.
- Changes accepted: None. Read-only review.
- Testing: Verified by reading the source files and tracing the GET /tasks request.

Activity 2: Review the Task API Design

- Action: Asked Code Zero to verify the REST API endpoints, validation rules, and error handling.
- Files reviewed:
  - backend/src/routes/taskRoutes.js
  - backend/src/controllers/taskController.js
  - backend/src/middleware/errorHandler.js
  - frontend/src/services/taskApi.js
- Findings: Verified GET /tasks, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id, and GET /health.
- Validation: Confirmed title length, status and priority enums, and task ID validation.
- Error handling: Reviewed centralized error handling and frontend getErrorMessage().
- Changes accepted: None. Read-only review.
- Testing: Verified endpoint definitions, validation rules, and error responses by reading the code.

Activity 3: Examine the Mongoose Task Model

- Action: Asked Code Zero to examine the Task schema and compare backend validation with the frontend form.
- Files reviewed:
  - backend/src/models/Task.js
  - backend/src/controllers/taskController.js
  - frontend/src/components/TaskForm.jsx
  - README.md
- Findings: Reviewed title, description, status, priority, dueDate, and automatic timestamps.
- Validation: Confirmed title minimum 2 characters and maximum 100 characters, description maximum 500 characters, and status/priority enum values.
- Observation: The HTML title input does not have a minlength attribute, but JavaScript and backend validation enforce the minimum.
- Changes accepted: None. Read-only review.
- Testing: Compared Mongoose schema constraints with frontend form behavior and README requirements.

Activity 4: Review the React Task Form and Task Card

- Action: Asked Code Zero to review task creation, editing, status changes, and task card display.
- Files reviewed:
  - frontend/src/components/TaskForm.jsx
  - frontend/src/components/TaskCard.jsx
  - frontend/src/App.jsx
  - frontend/src/services/taskApi.js
- Findings:
  - Reviewed task creation and editing.
  - Confirmed minimum 2-character title validation.
  - Reviewed description and due date inputs.
  - Verified color-coded priority labels.
  - Reviewed status cycling: Pending → In Progress → Completed → Pending.
  - Traced component communication through App.jsx and taskApi.
- UX observations: Status icons, priority colors, loading indicators, and empty-state messages improve usability.
- Changes accepted: None. Read-only review.
- Testing: Verified UI behavior and API connections by reading the source code.

Activity 5: Investigate a Real Bug or Edge Case

- Action: Asked Code Zero to compare frontend and backend search functionality.
- Files reviewed:
  - backend/src/controllers/taskController.js
  - frontend/src/App.jsx
- Issue identified: Backend search currently matches only task titles, whereas frontend search matches both titles and descriptions.
- Evidence:
  - taskController.js, line 12: searches the title field.
  - App.jsx, line 46: searches title and description.
- Impact: Backend search results may not include tasks that match only through their descriptions when server-side search is used.
- Suggested fix: Use MongoDB's $or operator to search both title and description.
- Changes accepted: None. The suggested fix was not applied.
- Testing: Compared the backend and frontend search conditions by reading the code.

---

Overall Conclusion

Completed five Code Zero activities covering project architecture, REST API design, Mongoose schema validation, React UI components, and bug investigation.

These activities improved my understanding of MERN stack architecture, API communication, validation, error handling, frontend components, and debugging.

All activities were performed as read-only reviews. No project source files were modified during these activities.  