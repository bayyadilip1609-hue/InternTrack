# InternTrack – Internship Management System

InternTrack is a MERN-based internship management application that helps users organize, track, and monitor their internship applications in one place.

## Features

- Add new internship applications.
- View all saved applications.
- Edit application details.
- Delete applications.
- Track application statuses such as Applied, Interview, and Selected.
- Search applications by company or role.
- Filter applications by status.
- View dashboard statistics.
- Store application data in MongoDB Atlas.
- Validate application inputs on the backend.
- Handle invalid IDs, validation errors, and unexpected server errors safely.

## Technology Stack

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Bootstrap

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Project Structure

```text
InternTrack/
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
├── server/
│   ├── config/
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── screenshots/
│   └── dashboard.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bayyadilip1609-hue/InternTrack.git
cd InternTrack
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 4. Start the application

From the `server` directory, run:

```bash
npm run dev
```

Open the application in your browser:

http://localhost:5000

The Express server serves the frontend and handles backend API requests.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/applications` | Retrieve applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Validation and Error Handling

- Company names are limited to 100 characters.
- Job roles are limited to 120 characters.
- Notes are limited to 1000 characters.
- Invalid application dates are rejected.
- Invalid application IDs return a client error.
- Unexpected server errors return safe generic messages.

## CodeZero Development Activities

CodeZero AI IDE was used during the development and review process.

1. **Architecture Analysis:** Reviewed the frontend, backend, database model, API routes, and application data flow.
2. **Frontend Architecture Review:** Examined the existing frontend implementations and evaluated options for consolidating them.
3. **Backend Validation and Error Handling:** Improved input validation, MongoDB ID checks, and safe error responses. Independently verified the changes using API tests.

## Testing

The application was manually tested using the browser and PowerShell's `Invoke-RestMethod` for API testing.

**Frontend testing:**
- Creating, updating, and deleting applications.
- Searching and filtering applications.
- Verifying data persistence after refreshing the browser.

**Backend API testing:**
- Checking API health and retrieving applications.
- Testing application creation and validation.
- Testing invalid company, role, and notes lengths.
- Testing invalid application dates.
- Testing invalid MongoDB application IDs.
- Verifying API error responses and database persistence.

## Screenshots

### Dashboard

![InternTrack Dashboard](screenshots/dashboard.png)

## Important Note

This is a single-user demonstration project. Authentication and multi-user access control are not currently implemented.

## Future Improvements

- User authentication and authorization.
- Advanced analytics and application statistics.
- Application deadline reminders.
- Export application data.
- Automated testing.

## Author

**Dilip Kumar**

GitHub: https://github.com/bayyadilip1609-hue

LinkedIn: https://www.linkedin.com/in/dilip-kumar-a2a44a342

---

*InternTrack – Simplifying Internship Application Management.*
