# Study Tracker

A full-stack student study tracking application that helps students organize subjects and monitor their learning progress.

## Features
- Add and delete subjects.
- Edit subject names.
- Track subject progress using sliders.
- View overall learning progress.
- Input validation and error handling.
- Store data persistently in a MySQL database.

## Technologies Used
- React
- Vite
- JavaScript
- Node.js
- Express.js
- MySQL
- HTML and CSS
- Fetch API

## Project Structure
- `src/` – React frontend
- `src/components/` – Frontend components
- `Backend/` – Backend application
- `Backend/server.js` – Express server and API routes
- `Backend/db.js` – MySQL database connection
- `Backend/schema.sql` – Database schema

## Database Setup

This project uses MySQL.

### Local Database Setup

1. Open MySQL Workbench.
2. Run the SQL commands in `Backend/schema.sql`.
3. This creates the `study_tracker` database and the `subjects` table.

The `subjects` table contains:

| Column | Data Type | Constraint |
|---|---|---|
| id | INT | Primary Key, Auto Increment |
| name | VARCHAR(100) | NOT NULL |
| progress | INT | Default 0 |

### Database Configuration

Create a `.env` file inside the `Backend` folder:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=study_tracker
```

For deployment, the database connection variables are configured in Render using the Railway MySQL database credentials.

**Do not upload your `.env` file or database passwords to GitHub.**

## Installation and Setup

### Backend

```bash
cd Backend
npm install
node server.js
```

The backend runs on port 5000 locally.

### Frontend

Open another terminal in the project root:

```bash
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

Base URL: `https://study-tracker-ua6o.onrender.com`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/subjects` | Retrieve all subjects |
| POST | `/subjects` | Add a new subject |
| PUT | `/subjects/:id` | Update subject name or progress |
| DELETE | `/subjects/:id` | Delete a subject |

The APIs communicate with the MySQL database to perform CRUD operations.

## Deployment

- **Frontend:** GitHub Pages
- **Backend:** Render
- **Database:** Railway MySQL

### Live Links

- Frontend: https://nivedya-t-prakash.github.io/Study_Tracker/
- Backend: https://study-tracker-ua6o.onrender.com
- GitHub Repository: https://github.com/nivedya-t-prakash/Study_Tracker

## Author

Nivedya T Prakash