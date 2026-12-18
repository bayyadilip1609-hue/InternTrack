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
- Validate application inputs on the frontend and backend.
- Handle invalid IDs, validation errors, and unexpected server errors safely.
- Display loading states and meaningful feedback during application operations.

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
- Invalid or missing application dates are rejected.
- Invalid application IDs return a client error.
- Non-existent applications return an appropriate not-found response.
- Unexpected server errors return safe generic messages.
- Detailed unexpected errors are logged on the server rather than exposed to clients.

## CodeZero Development Activities

CodeZero AI IDE (Frigga CodeZero) was used during the development, analysis, debugging, and improvement of InternTrack.

The following development activities were performed:

### 1. Architecture Analysis

- Analysed the overall project structure.
- Reviewed frontend and backend responsibilities.
- Traced the application flow between React components, Express APIs, controllers, models, and MongoDB.
- Identified the existing frontend implementations and how the application is served.

**Outcome:** Gained a clearer understanding of the application architecture and identified areas for improvement.

### 2. Frontend Architecture Review

- Reviewed the existing frontend implementations.
- Examined the Vite-based React source and standalone React CDN/Babel frontend.
- Evaluated options for consolidating the frontend architecture.
- Reviewed the impact of the existing build environment on the proposed changes.

**Outcome:** Evaluated the frontend architecture and retained the working standalone frontend to preserve the application's functionality.

### 3. Backend Validation and Error Handling

- Reviewed backend validation and error-handling logic.
- Improved company, role, notes, and application date validation.
- Added MongoDB ObjectId checks before update and delete operations.
- Improved handling of validation errors and invalid application IDs.
- Prevented raw unexpected database errors from being exposed to API clients.

**Independent verification:** Tested API responses using PowerShell `Invoke-RestMethod`, including invalid dates, excessive field lengths, and invalid MongoDB IDs.

**Outcome:** Improved backend reliability and safer API error responses.

### 4. Frontend Error Handling and User Experience Improvements

- Analysed the standalone React frontend for error-handling and usability issues.
- Improved API request handling for network failures, invalid JSON responses, empty responses, and HTTP errors.
- Added separate loading and refreshing states.
- Added saving and deleting states to prevent duplicate operations.
- Improved form validation with required fields and character limits.
- Added clearer feedback for successful operations and failed list refreshes.
- Improved the distinction between loading errors, empty application lists, and filtered results with no matches.
- Improved the default application date using the local date.

**Independent verification:**
- Tested creating, editing, and deleting applications.
- Verified that the company name field accepts a maximum of 100 characters.
- Verified that the notes field accepts a maximum of 1000 characters.
- Verified required application date validation.
- Confirmed that application data persists after refreshing the browser.
- Reviewed the API request helper for safe handling of network and HTTP errors.

**Outcome:** Improved frontend validation, error handling, loading feedback, and overall user experience.

## Testing

The application was manually tested using the browser and PowerShell's `Invoke-RestMethod` for API testing.

**Frontend testing:**

- Creating, updating, and deleting applications.
- Searching and filtering applications.
- Verifying form validation and field character limits.
- Checking loading and operation feedback.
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
