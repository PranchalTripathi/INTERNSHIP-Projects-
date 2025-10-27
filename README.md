# User Management System

A full-stack web application for managing user profiles with CRUD operations.

## Features

- **Create** new users with name, email, and age
- **Read** and display all users in a table
- **Update** existing user information
- **Delete** users with confirmation
- Responsive design for mobile and desktop
- Real-time form validation
- SQLite database for data persistence

## Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript (Vanilla)
- Responsive grid layout
- Modern UI with hover effects

**Backend:**
- Node.js with Express.js
- SQLite3 database
- RESTful API endpoints
- CORS enabled

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and go to `http://localhost:3000`

## API Endpoints

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Development

For development with auto-restart:
```bash
npm run dev
```

## Database

The application uses SQLite with a `users.db` file that will be created automatically when you first run the server.

User schema:
- `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
- `name` (TEXT, NOT NULL)
- `email` (TEXT, UNIQUE, NOT NULL)
- `age` (INTEGER, OPTIONAL)
- `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)