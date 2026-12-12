# CareerOpsDesk – Job Application Tracking System

CareerOpsDesk is a MERN stack web application designed to help users manage and track their job applications in one place.

## Features

- Dashboard with application statistics.
- Add new job applications.
- View all job applications.
- Edit application details.
- Delete applications.
- Search applications by company or role.
- Filter applications by status.
- Track application statuses: Applied, Assessment, Interview, Offer, and Rejected.
- MongoDB database integration.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
CareerOpsDesk/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── assets/
│       ├── api.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── server/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env.example
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/yashwanth080/CareerOpsDesk.git
cd CareerOpsDesk
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB connection string. Never upload your actual `.env` file to GitHub.

### 4. Start the backend

```bash
npm start
```

Backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Get all applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Database

MongoDB Atlas is used to store job application details.

## AI Development Experience – Frigga CodeZero

Frigga CodeZero was used as an AI development assistant during the project.

The following activities were performed:

### 1. Project Architecture Review
- Reviewed the initial MERN project architecture.
- Examined the frontend and backend project structure.
- Used suggestions to guide project organization.

### 2. Pull Request / Code Review
- Used the CodeZero PR Reviewer to review project code.
- Examined the suggestions and compared them with the actual implementation.
- Independently tested application functionality.

### 3. Security Review
- Used the CodeZero Security Reviewer to identify potential security concerns.
- Reviewed environment variable handling and repository security.
- Independently verified that the actual `.env` file was excluded from GitHub.

### 4. Final Project Review
- Used CodeZero for a final project review.
- Reviewed the reported issues and improvement suggestions.
- Verified relevant findings against the project files.

CodeZero suggestions were reviewed and checked against the actual project implementation.

## Future Improvements

- User authentication.
- Interview reminders.
- Application analytics.
- Deployment to a cloud platform.

## Application Screenshot

![CareerOpsDesk Dashboard](client/public/Screenshot%202026-12-12%20143552.png)

## Author

CareerOpsDesk – MERN Stack Project

GitHub Repository: https://github.com/yashwanth080/CareerOpsDesk