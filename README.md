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
git clone YOUR_GITHUB_REPOSITORY_URL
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

## AI Development Experience

Frigga CodeZero was used during development for architecture review and final project review. Its suggestions were reviewed against the actual project code, and changes were verified independently.

## Future Improvements

- User authentication.
- Interview reminders.
- Application analytics.
- Deployment to a cloud platform.

## Author

CareerOpsDesk – MERN Stack Project
## Application Screenshot

![CareerOpsDesk Dashboard](client/public/Screenshot%202026-12-12%20143552.png)
