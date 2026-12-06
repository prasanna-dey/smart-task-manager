# Smart Task Manager with AI Prioritization

A full-stack MERN task manager where a Generative AI model analyzes every task and suggests a **priority level** and a **realistic deadline**, with a short reason for its decision.

**Live demo:** https://smart-task-manager-wine-gamma.vercel.app/

> The backend runs on a free hosting plan and sleeps when idle. The first request after a quiet period can take 30 to 50 seconds. Open the live link once and give it a moment to wake up.

![Landing page in dark mode](docs/screenshots/landing-dark.png)

## Features

- **AI priority and deadline:** each new task is sent to Gemini, which returns a priority (low, medium, high), a deadline in days and a one-line reason
- **Auto re-analysis on edit:** changing a task's title or description runs the AI again, while simple changes like marking it done do not
- **Re-analyze on demand:** one click to run the AI analysis again on any task
- **Complete CRUD:** create, read, update and delete tasks
- **Dashboard:** stats for total, completed and high priority pending tasks, plus All, To do and Done filters
- **Per-browser task lists:** every visitor sees only their own tasks, without needing to sign up
- **Dark and light mode:** follows the system theme on first visit and remembers the choice
- **Responsive UI:** built with Tailwind CSS, Lucide icons and the Inter font
- **Graceful AI failure:** if the AI is unavailable the task is still saved with a default priority and the app keeps working

## Screenshots

| Tasks page (dark) | Tasks page (light) |
| --- | --- |
| ![Tasks page in dark mode](docs/screenshots/tasks-dark.png) | ![Tasks page in light mode](docs/screenshots/tasks-light.png) |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Router, Axios, Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB Atlas with Mongoose |
| AI | Google Gemini API (`@google/genai`) |
| Hosting | Vercel (frontend), Render (backend) |

## How It Works

```
Browser (React on Vercel)
        |  REST API + x-visitor-id header
        v
Express API (Render)  ----->  Gemini API
        |                     (priority, deadline, reason)
        v
MongoDB Atlas
```

1. The user adds a task with a title and optional details.
2. The Express API builds a prompt with the task text and today's date and asks Gemini to reply with JSON only: `priority`, `deadlineDays` and `reason`.
3. The response is validated. An unknown priority falls back to `medium`, and the number of days is clamped between 1 and 60.
4. The deadline date is calculated in code from `deadlineDays`, because language models are unreliable at date arithmetic.
5. The task is saved to MongoDB and returned to the UI.

If the AI call fails, the task is still created with a default priority. A failed re-analysis returns a clear error and keeps the existing values instead of overwriting them.

## Project Structure

```
smart-task-manager/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Navbar, Hero, Features, Footer, TaskManager, TaskForm, TaskCard, Stats, ThemeToggle
│   │   ├── api.js          # Axios instance, visitor id header, API helpers
│   │   └── App.jsx         # Routes: / (landing) and /tasks
│   └── vercel.json         # SPA rewrite so /tasks works on refresh
├── server/                 # Express backend
│   ├── models/Task.js      # Mongoose schema
│   ├── routes/tasks.js     # CRUD and re-analyze routes
│   ├── services/ai.js      # Gemini prompt, parsing, validation, fallback
│   ├── middleware/         # visitor id check and AI rate limiter
│   └── server.js
└── docs/screenshots/       # README images
```

## API Endpoints

Every request needs an `x-visitor-id` header. The frontend generates it automatically and stores it in `localStorage`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/tasks` | List the visitor's tasks |
| POST | `/api/tasks` | Create a task and analyze it with AI |
| PUT | `/api/tasks/:id` | Update a task, re-runs AI if the text changed |
| POST | `/api/tasks/:id/reanalyze` | Run the AI analysis again |
| DELETE | `/api/tasks/:id` | Delete a task |

## Run Locally

**Prerequisites:** Node.js 18 or newer, a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and a [Gemini API key](https://aistudio.google.com/).

```bash
git clone https://github.com/prasanna-dey/smart-task-manager.git
cd smart-task-manager
```

**1. Backend**

```bash
cd server
npm install
```

Create `server/.env`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=a_current_gemini_flash_model_name
```

```bash
npm run dev
```

**2. Frontend** (in a second terminal)

```bash
cd client
npm install
```

Create `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Open http://localhost:5173.

## Deployment Notes

- **Frontend:** deployed on Vercel with the root directory set to `client`. `VITE_API_URL` points to the Render backend and ends with `/api`.
- **Backend:** deployed on Render with the root directory set to `server`, build command `npm install` and start command `npm start`. Secrets are stored as environment variables and never committed.
- **Database:** MongoDB Atlas allows connections from the hosting provider.
- **Region:** the backend runs in a US region because the Gemini API rejected requests coming from the Singapore server IP with a "location not supported" error.

## Design Decisions

- **No login:** authentication was out of scope for this project, so each browser gets a random visitor id and the API filters every query by it. Replacing the id with a user id from a JWT would be the next step.
- **Rate limiting:** AI-backed routes are limited per IP to protect the free API quota.
- **Model name in config:** the Gemini model is read from an environment variable, so a deprecated model can be swapped without changing code.

## Author

Built by **Prasanna Dey** - [GitHub](https://github.com/prasanna-dey)
