# InternTrack – Internship Management System

InternTrack is a web-based internship management system built using the MERN stack. It helps users organize, monitor, and manage internship applications through a centralized dashboard.

The application provides functionality to add, update, delete, search, and filter internship applications, with application data stored persistently in MongoDB.

## Application Preview

![InternTrack Dashboard](dashboard.png)

## Features

- **Dashboard:** View an overview of internship applications and their statuses.
- **Application Management:** Add, edit, and delete internship application records.
- **Search:** Find applications using the available search functionality.
- **Status Filtering:** Filter applications based on their application status.
- **Persistent Storage:** Store application records in MongoDB.
- **REST API:** Backend API built with Express.js.
- **Responsive Interface:** Dashboard designed to work across different screen sizes.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Database ODM | Mongoose |
| API Communication | Fetch API |
| Development Tools | Visual Studio Code, Git, GitHub |

## Project Structure

```text
InternTrack/
│
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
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

```bash
git clone https://github.com/bayyadilip1609-hue/InternTrack.git
cd InternTrack
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 4. Start the Application

From the `server` directory, run:

```bash
npm run dev
```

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

## Author

**Dilip Kumar**

GitHub: [bayyadilip1609-hue](https://github.com/bayyadilip1609-hue)

LinkedIn: [Dilip Kumar](https://www.linkedin.com/in/dilip-kumar-a2a44a342)

---

*InternTrack – Simplifying Internship Application Management.*
