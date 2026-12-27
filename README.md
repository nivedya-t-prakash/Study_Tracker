# Study Tracker

A full-stack student study tracking application.

## Features
- Add and delete subjects.
- Track subject progress using sliders.
- View overall progress.
- Input validation.
- Store data permanently in MySQL.

## Technologies Used
- React
- Vite
- JavaScript
- Node.js
- Express.js
- MySQL
- HTML and CSS

## Project Structure
- `src/` – Frontend
- `Backend/` – Backend
- `Backend/server.js` – API routes
- `Backend/db.js` – Database connection

## Database
Database: `study_tracker`

Table: `subjects`

| Column | Type |
|---|---|
| id | INT |
| name | VARCHAR(100) |
| progress | INT |

## Setup

### Backend
```bash
cd Backend
npm install
node server.js
```

### Frontend
```bash
npm install
npm run dev
```

Create a `.env` file inside Backend with your MySQL password:

`DB_PASSWORD=your_mysql_password`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /subjects | Get all subjects |
| POST | /subjects | Add a subject |
| PUT | /subjects/:id | Update subject progress |
| DELETE | /subjects/:id | Delete a subject |

## Author
Nivedya T Prakash