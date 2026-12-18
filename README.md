# InternTrack – Internship Management System

InternTrack is a MERN-based internship management application that helps users organize, track, and monitor their internship applications in one place.

## Features

- Add new internship applications.
- View all saved applications.
- Edit application details.
- Delete applications.
- Track application statuses: Applied, Interview, Selected, and other supported statuses.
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
<<<<<<< HEAD
│
=======
>>>>>>> 390b7b0 (Improve backend validation and add project documentation)
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
<<<<<<< HEAD
│
├── server/
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository
=======
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── screenshots/
│   └── Dashboard.png
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository
>>>>>>> 390b7b0 (Improve backend validation and add project documentation)

```bash
git clone https://github.com/bayyadilip1609-hue/InternTrack.git
cd InternTrack
```

<<<<<<< HEAD
### 2. Install Backend Dependencies
=======
### 2. Install backend dependencies
>>>>>>> 390b7b0 (Improve backend validation and add project documentation)

```bash
cd server
npm install
```

<<<<<<< HEAD
### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

=======
### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

>>>>>>> 390b7b0 (Improve backend validation and add project documentation)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

<<<<<<< HEAD
Replace the MongoDB URI with your own connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 4. Start the Application

From the `server` directory, run:
=======
Replace the MongoDB value with your own connection string. Never upload your `.env` file or database credentials to GitHub.

### 4. Start the backend
>>>>>>> 390b7b0 (Improve backend validation and add project documentation)

```bash
npm run dev
```

<<<<<<< HEAD
The application will be available at:

**http://localhost:5000**

The Express server serves the frontend and handles backend API requests.

## API

The backend provides application-management endpoints under:

```text
/api/applications
```

The API supports the following operations:

- Retrieve internship applications.
- Create a new application.
- Update an existing application.
- Delete an application.

## Testing

The following application workflows have been manually tested:

- Creating an internship application.
- Updating application details and status.
- Searching for applications.
- Filtering applications by status.
- Deleting an application.
- Verifying data persistence after refreshing the browser.

## Future Improvements

- User authentication and authorization.
- Advanced analytics and application statistics.
- Application deadline reminders.
- Export application data.
- Improved validation and automated testing.
=======
### 5. Open the application

Visit:

http://localhost:5000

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

CodeZero AI IDE was used as part of the development and review process.

1. **Architecture Analysis:** Reviewed the frontend, backend, database model, API routes, and application data flow.
2. **Frontend Architecture Review:** Examined the existing frontend implementations and evaluated options for consolidating them.
3. **Backend Validation and Error Handling:** Improved input validation, MongoDB ID checks, and safe error responses. Verified the changes with syntax checks and API tests.

## Testing

The application was manually tested for:

- Creating, updating, and deleting applications.
- Searching and filtering applications.
- Persistence of records after refreshing the browser.
- Invalid company, role, and notes lengths.
- Invalid application dates.
- Invalid MongoDB application IDs.
- API health and application retrieval.

## Screenshots

### Dashboard

![InternTrack Dashboard](screenshots/dashboard.png)

## Important Note

This is a single-user demonstration project. Authentication and multi-user access control are not currently implemented.
>>>>>>> 390b7b0 (Improve backend validation and add project documentation)

## Author

**Dilip Kumar**

<<<<<<< HEAD
GitHub: [bayyadilip1609-hue](https://github.com/bayyadilip1609-hue)

LinkedIn: [Dilip Kumar](https://www.linkedin.com/in/dilip-kumar-a2a44a342)

---

*InternTrack – Simplifying Internship Application Management.*
=======
GitHub: https://github.com/bayyadilip1609-hue

LinkedIn: https://www.linkedin.com/in/dilip-kumar-a2a44a342
>>>>>>> 390b7b0 (Improve backend validation and add project documentation)
