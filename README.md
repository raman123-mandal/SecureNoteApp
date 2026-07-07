# SecureNoteApp

A secure note-taking web application built with Node.js, Express, MongoDB, and EJS.

## Features

- User registration and login with JWT authentication
- Create, read, update, and delete personal notes
- Admin panel to view and manage all users and their notes
- Password hashing with bcrypt
- Protected routes with authentication middleware

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Templating:** EJS
- **Authentication:** JWT, cookie-parser
- **Security:** bcrypt, httpOnly cookies

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Installation

1. Clone the repository
   ```
   git clone https://github.com/raman123-mandal/SecureNoteApp.git
   ```

2. Install dependencies
   ```
   cd SecureNoteApp
   npm install
   ```

3. Create a `.env` file based on `.env.example`
   ```
   PORT=7000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   ```

4. Start the server
   ```
   npm start
   ```

5. Open your browser and visit `http://localhost:7000`

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /register | Register page |
| POST | /register | Register user |
| GET | /login | Login page |
| POST | /login | Login user |
| POST | /logout | Logout user |
| GET | /dashboard | User dashboard |
| GET | /notes | Create note page |
| POST | /notes | Save note |
| GET | /showNotes | View all notes |
| GET | /notes/edit/:id | Edit note page |
| POST | /notes/edit/:id | Update note |
| POST | /notes/delete/:id | Delete note |
| GET | /admin/view-users | Admin - view all users |
| POST | /admin/delete-user/:id | Admin - delete user |
| GET | /admin/user-notes/:id | Admin - view user notes |

## License

MIT
