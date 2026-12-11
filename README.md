# Smart Task Manager with AI Prioritization

A full-stack MERN task manager where a Generative AI model analyzes every task and suggests a **priority**, a **category** and a **realistic deadline**, with a short reason. An **analytics dashboard** turns the task data into charts and insights.

**Live demo:** https://smart-task-manager-wine-gamma.vercel.app/

> The backend runs on a free hosting plan and sleeps when idle. The first request after a quiet period can take 30 to 50 seconds. Open the live link once and give it a moment to wake up.

![Landing page in dark mode](docs/screenshots/landing-dark.png)

## Features

- **AI priority, category and deadline:** each new task is sent to Gemini, which returns a priority (low, medium, high), a category (Study, Work, Personal, Health, Finance, Other), a deadline in days and a one-line reason
- **Analytics dashboard:** completion rate, total, completed and overdue tasks, tasks by category, **average days planned by AI vs days actually taken** per category, priority split, a 7-day activity chart and auto-generated insights
- **Auto re-analysis on edit:** changing a task's title or description runs the AI again, while simple changes like marking it done do not
- **Re-analyze on demand:** one click to run the AI analysis again on any task
- **Complete CRUD:** create, read, update and delete tasks, with stats and All, To do and Done filters
- **Per-browser task lists:** every visitor sees only their own tasks, without needing to sign up
- **Dark and light mode:** follows the system theme on first visit and remembers the choice
- **Responsive UI:** built with Tailwind CSS, Lucide icons and the Inter font
- **Graceful AI failure:** if the AI is unavailable the task is still saved with a default priority and the app keeps working

## Screenshots

| Tasks (dark) | Analytics (dark) |
| --- | --- |
| ![Tasks page in dark mode](docs/screenshots/tasks-dark.png) | ![Analytics dashboard in dark mode](docs/screenshots/analytics-dark.png) |

| Tasks (light) | Analytics (light) |
| --- | --- |
| ![Tasks page in light mode](docs/screenshots/tasks-light.png) | ![Analytics dashboard in light mode](docs/screenshots/analytics-light.png) |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Router, Axios, Recharts, Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB Atlas with Mongoose, aggregation pipelines for analytics |
| AI | Google Gemini API (`@google/genai`) |
| Hosting | Vercel (frontend), Render (backend) |

## How It Works

```
Browser (React on Vercel)
        |  REST API + x-visitor-id header
        v
Express API (Render)  ----->  Gemini API
        |                     (priority, category, deadline, reason)
        v
MongoDB Atlas  ----->  aggregation pipeline  ----->  analytics dashboard
```

1. The user adds a task with a title and optional details.
2. The Express API builds a prompt with the task text and today's date and asks Gemini to reply with JSON only: `priority`, `category`, `deadlineDays` and `reason`.
3. The response is validated. An unknown priority falls back to `medium`, an unknown category falls back to `Other`, and the number of days is clamped between 1 and 60.
4. The deadline date is calculated in code from `deadlineDays`, because language models are unreliable at date arithmetic.
5. The task is saved to MongoDB. When a task is marked done, `completedAt` is stored so the real time taken can be measured.
6. The analytics endpoint runs a MongoDB aggregation (`$match`, `$addFields`, `$facet`, `$group`) to compute completion rate, category-wise planned and actual days, and daily activity. The React dashboard only renders the result.

If the AI call fails, the task is still created with a default priority. A failed re-analysis returns a clear error and keeps the existing values instead of overwriting them.

## Project Structure

```
smart-task-manager/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Navbar, Hero, Features, Footer, TaskManager, TaskForm,
│   │   │                   # TaskCard, Stats, Analytics, ThemeToggle
│   │   ├── api.js          # Axios instance, visitor id header, API helpers
│   │   └── App.jsx         # Routes: / (landing), /tasks and /analytics
│   └── vercel.json         # SPA rewrite so routes work on refresh
├── server/                 # Express backend
│   ├── models/Task.js      # Mongoose schema
│   ├── routes/tasks.js     # CRUD and re-analyze routes
│   ├── routes/analytics.js # Aggregation pipeline for the dashboard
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
| GET | `/api/analytics` | Completion rate, category-wise time, priority split and 7-day activity |

## Run Locally

You need Node.js 18 or newer, a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and a [Gemini API key](https://aistudio.google.com/).

```bash
git clone https://github.com/prasanna-dey/smart-task-manager.git
cd smart-task-manager
```

**Backend:** create `server/.env`, then run:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=a_current_gemini_flash_model_name
```

```bash
cd server && npm install && npm run dev
```

**Frontend:** in a second terminal, create `client/.env`, then run:

```
VITE_API_URL=http://localhost:5000/api
```

```bash
cd client && npm install && npm run dev
```

Open http://localhost:5173.

## Deployment Notes

- **Frontend:** Vercel, root directory `client`. `VITE_API_URL` points to the Render backend and ends with `/api`.
- **Backend:** Render, root directory `server`, build command `npm install`, start command `npm start`. Secrets are environment variables and are never committed.
- **Database:** MongoDB Atlas, with network access allowed for the hosting provider.
- **Region:** the backend runs in a US region because the Gemini API rejected requests from the Singapore server IP with a "location not supported" error.

## Design Decisions

- **No login:** authentication was out of scope, so each browser gets a random visitor id and the API filters every query by it. Replacing it with a user id from a JWT would be the next step.
- **Rate limiting:** AI-backed routes are limited per IP to protect the free API quota.
- **Analytics in the database:** the numbers are computed with MongoDB aggregation instead of in the browser, so the frontend stays simple and the logic scales with the data.
- **Model name in config:** the Gemini model is read from an environment variable, so a deprecated model can be swapped without changing code.

## Author

Built by **Prasanna Dey** - [GitHub](https://github.com/prasanna-dey)
