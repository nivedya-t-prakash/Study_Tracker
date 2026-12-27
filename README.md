# Study Tracker

A web application that helps students manage subjects and track their learning progress.

## Technologies Used
- React
- Vite
- Node.js
- Express.js
- MySQL
- CSS

## Features
- Add subjects
- View subjects
- Update subject progress
- Delete subjects
- Store data in MySQL
- Input validation and error handling

## Project Structure
- `src/` – Frontend
- `Backend/` – Backend
- `Backend/server.js` – REST API
- `Backend/db.js` – Database connection

## Database
Database: `study_tracker`

Table: `subjects`

| Column | Type |
|---|---|
| id | INT (Primary Key, Auto Increment) |
| name | VARCHAR(100) |
| progress | INT |

## How to Run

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

Backend runs on port 5000.

## Author
Nivedya T Prakash