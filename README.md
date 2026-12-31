# Full Stack Web Development – MERN Internship (16 Weeks)

This repository contains my weekly assignments and practical projects completed during a **16-week Full Stack Web Development Internship**.

The internship focuses on building responsive user interfaces, developing interactive web applications, creating backend services, integrating databases and deploying full-stack applications using modern web technologies.

## Technologies Covered

- HTML5, CSS3 and Tailwind CSS
- JavaScript (ES6+)
- React.js and React Router
- Node.js and Express.js
- MongoDB and Mongoose
- REST APIs and JWT Authentication
- Git and GitHub
- Docker and deployment
- Next.js

---

## Repository Structure

```text
Full-Stack-Web-Development-MERN-Internship-16-Weeks/
│
├── README.md
│
├── week-01/
│   ├── index.html
│   ├── input.css
│   ├── output.css
│   ├── package.json
│   └── package-lock.json
│
├── week-02/
│   ├── index.html
│   ├── app.js
│   ├── weather-guntur.json
│   ├── weather-hyderabad.json
│   ├── test.html
│   └── README.md
│
├── week-03/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── week-04/
│   ├── package.json
│   ├── package-lock.json
│   ├── validation.cjs
│   ├── app.cjs
│   ├── server.cjs
│   ├── test-api.sh
│   ├── README.md
│   └── index.html
│
└── week-05/
    ├── README.md
    ├── server/
    │   ├── package.json
    │   ├── .env.example
    │   ├── server.cjs
    │   └── test-auth.sh
    │
    └── client/
        ├── package.json
        ├── vite.config.js
        ├── index.html
        └── src/
            ├── App.jsx
            ├── main.jsx
            └── index.css
```

---

# Weekly Assignments

## Week 1 – Responsive Landing Page

**Assignment:** Responsive Landing Page for a College Technical Club

### Project Overview

Designed and developed a responsive landing page for a college technical club named **Apex Developers Club** using HTML5 and Tailwind CSS.

The website provides information about the club, upcoming events, membership registration and contact details.

### Technologies Used

- HTML5
- Tailwind CSS
- CSS Flexbox
- CSS Grid

### Features

- Responsive navigation bar.
- Hero section with a call-to-action.
- Technical event cards.
- Membership registration form (frontend mockup).
- Contact information section.
- Responsive layout for different screen sizes.
- Semantic HTML structure.

**Note:** The membership form is a static frontend mockup. Form submissions are not stored because a backend has not been connected.

### How to Run

```bash
cd week-01
npm install
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

Open `index.html` in your browser.

### Learning Outcomes

- Understood HTML5 page structure.
- Practiced responsive web design.
- Learned Tailwind CSS utility classes.
- Used Flexbox and Grid for layouts.
- Created a static form interface.

---

## Week 2 – Weather & Study Planner Pro

**Assignment:** Weather and Study Planner Web Application

### Project Overview

Developed an interactive web application combining a weather dashboard with a study task planner. The application uses local JSON weather fixtures and JavaScript to manage tasks and update the interface dynamically.

### Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- JSON
- LocalStorage

### Features

**Weather Dashboard**

- Weather information using local JSON fixtures.
- Guntur and Hyderabad sample weather data.
- Temperature display and dynamic weather icons.
- Humidity and wind information.
- Loading and error states.
- AbortController-based request handling.

**Study Planner**

- Add and manage study tasks.
- High, Medium and Low task priorities.
- Search tasks using keywords.
- Filter tasks by completion status.
- Completion progress bar.
- Clear completed tasks.
- Undo delete notification.
- Dark and light theme support.
- Theme preference persistence using LocalStorage.

**Testing**

- Separate `test.html` page.
- Tests for empty arrays and task filtering.
- Tests for immutable updates.
- LocalStorage schema validation.

### How to Run

```bash
cd week-02
npx --yes http-server . -p 8080 -c-1
```

Open the application:

```text
http://127.0.0.1:8080
```

Open the test page:

```text
http://127.0.0.1:8080/test.html
```

**Note:** Weather information is based on local sample JSON files, not a live weather API.

### Learning Outcomes

- Practiced JavaScript DOM manipulation.
- Worked with JSON data.
- Learned LocalStorage.
- Implemented search and filtering.
- Practiced asynchronous request handling.
- Understood basic frontend testing.

---

## Week 3 – React.js Components, Hooks & Routing

**Assignment:** Multi-Page React Dashboard

### Project Overview

Developed a multi-page **College Placement Dashboard** for R.V.R. & J.C. College of Engineering using React.js, Vite and React Router.

The application helps manage placement applications by allowing users to add company applications, track application statuses, filter records and view placement statistics.

### Technologies Used

- React.js
- JavaScript (ES6+)
- JSX
- Vite
- React Router DOM
- HTML5
- CSS3
- LocalStorage
- npm

### Features

**1. Overview Page**

- Displays total placement applications.
- Shows the number of applications in interview stage.
- Displays the number of selected applications.
- Provides quick navigation to the Applications page.

**2. Applications Page**

- Add new company applications.
- Enter company name and job role.
- Select application status.
- Filter applications by status.
- Update application status.
- Delete application records.
- Validate empty form fields.

**3. Profile Page**

- Displays college information.
- Shows total applications submitted.
- Displays selected application count.

**4. Navigation**

- React Router-based navigation.
- Overview, Applications and Profile routes.
- Active navigation link styling.
- 404 Not Found page.
- Browser back and forward navigation.

**5. State Management**

- Shared application data managed in the parent component.
- Controlled form inputs using `useState`.
- `useEffect` for LocalStorage synchronization and page title updates.
- Immutable updates using `map()` and `filter()`.
- Stable application IDs.
- Derived dashboard statistics.
- Application data persistence using LocalStorage.

### Installation and Setup

```bash
cd week-03
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

### Learning Outcomes

- Understood React components and JSX.
- Learned props and state management.
- Practiced `useState` and `useEffect` hooks.
- Implemented controlled forms.
- Learned React Router and multi-page navigation.
- Practiced immutable state updates.
- Used stable keys for rendering lists.
- Implemented LocalStorage persistence.
- Understood component composition and state ownership.
- Created a production build using Vite.

---

## Week 4 – Node.js & Express REST APIs

**Weekly Deliverable:** REST API Server with Validation

### Project Overview

Developed an **Event Registration REST API** using Node.js and Express 5 for R.V.R. & J.C. College of Engineering's **INNOVEX 2026 – Jnana Manthana 2K26**.

The project provides REST API endpoints to manage event registrations, validate user input, retrieve registration records, update attendance status and delete registrations.

It also includes a registration dashboard UI and a shell script for testing API endpoints.

### Technologies Used

- Node.js
- Express.js 5
- JavaScript (CommonJS)
- REST API
- JSON
- HTTP Methods
- Node.js Crypto (`randomUUID`)
- HTML5
- CSS3
- LocalStorage
- Bash and cURL

### Features

**1. Event Information**

- Displays event information for Jnana Manthana 2K26.
- Lists available technical events.
- Shows college and event details.
- Provides event codes and registration fee information.

**2. Registration Management**

- Register new event participants.
- Generate unique registration IDs.
- View all registrations.
- Retrieve an individual registration.
- Update registration details.
- Update attendance status.
- Delete registration records.

**3. Input Validation**

- Validates attendee names.
- Validates roll number format.
- Validates event codes.
- Checks attendance values as Boolean.
- Rejects unknown fields.
- Prevents blank and invalid inputs.
- Enforces maximum input lengths.

**4. Filtering and Pagination**

- Filter registrations by attendance status.
- Filter registrations by event code.
- Supports `limit` and `offset` query parameters.
- Restricts maximum page size.

**5. Error Handling**

- Handles malformed JSON.
- Handles oversized request bodies.
- Returns meaningful HTTP status codes.
- Provides consistent JSON error responses.
- Prevents internal stack traces from being exposed to clients.
- Handles missing registration IDs and unknown routes.

**6. Registration Dashboard UI**

- Displays total registrations.
- Shows attended and pending registrations.
- Provides a registration form.
- Filters registrations by event.
- Allows check-in and delete actions.
- Displays an HTTP API Inspector-style activity log.

**Note:** The included HTML dashboard uses LocalStorage for its registration data and is not connected to the Express backend.

### Project Folder Structure

```text
week-04/
│
├── package.json
├── package-lock.json
├── validation.cjs
├── app.cjs
├── server.cjs
├── test-api.sh
├── README.md
└── index.html
```

### Installation and Setup

```bash
cd week-04
npm install
npm start
```

The API server runs at:

```text
http://127.0.0.1:3000
```

### REST API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/events` | Get available event information | 200 |
| GET | `/registrations` | Get all registrations | 200 |
| GET | `/registrations/:id` | Get a registration by ID | 200 |
| POST | `/registrations` | Create a new registration | 201 |
| PATCH | `/registrations/:id` | Update registration details | 200 |
| DELETE | `/registrations/:id` | Delete a registration | 204 |

### API Testing

```bash
cd week-04
npm run test:curl
```

### Important Limitations

- Registrations are stored in an in-memory JavaScript `Map`.
- Data is cleared when the server restarts.
- Authentication and authorization are not implemented.
- The HTML dashboard is not yet connected to the Express API.

### Learning Outcomes

- Understood the Node.js runtime and asynchronous I/O.
- Learned to create a server using Express 5.
- Practiced REST API design.
- Implemented GET, POST, PATCH and DELETE operations.
- Learned middleware and request-body parsing.
- Implemented server-side validation.
- Practiced HTTP status codes and JSON responses.
- Used cURL to test API endpoints.
- Understood in-memory data storage and its limitations.

---

## Week 5 – MongoDB, Mongoose & JWT Authentication

**Weekly Deliverable:** Authenticated Full Stack App

### Project Overview

Developed an **Authenticated Full Stack Task Management Application** for R.V.R. & J.C. College of Engineering using React.js, Node.js, Express.js, MongoDB and Mongoose.

The application allows users to register and log in securely, create personal tasks, update task status, delete tasks and view their own task information.

JWT authentication is used to protect API endpoints, while MongoDB stores user accounts and task records.

### Technologies Used

**Frontend**
- React.js
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- REST API

### Features

**1. User Registration**

- Register using an email address and password.
- Validate email format.
- Enforce password length requirements.
- Hash passwords using bcrypt.
- Prevent duplicate email registrations.
- Return appropriate registration responses.

**2. User Login and Authentication**

- Authenticate users using email and password.
- Verify passwords using bcrypt.
- Generate signed JWT access tokens.
- Use HS256 token signing.
- Set a short token expiration time of 15 minutes.
- Verify token signature, issuer, audience and expiry.
- Protect task endpoints using authentication middleware.

**3. Private Task Management**

- Add new personal tasks.
- Display authenticated user's tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Set task priority:
  - High
  - Medium
  - Low
- Search tasks by title.
- Filter tasks by completion status.
- Display total, open and completed task counts.
- Show task completion progress.

**4. Database Management**

- Store users in MongoDB.
- Store tasks in MongoDB.
- Use Mongoose schemas and models.
- Store hashed passwords instead of plaintext passwords.
- Apply a unique email index.
- Associate each task with its authenticated owner.
- Use a compound index for owner-based task queries.

**5. Authorization and Security**

- Use Bearer token authentication.
- Retrieve the user identity from the verified JWT.
- Restrict task queries to the authenticated owner.
- Prevent users from accessing another user's tasks.
- Validate MongoDB ObjectIds.
- Validate task titles, completion values and priorities.
- Handle duplicate account registration.
- Keep the JWT signing secret in server environment variables.
- Clear the client session when an unauthorized response occurs.

**6. User Interface**

- React-based private task dashboard.
- Registration and login forms.
- Dark and light theme switching.
- Task search and filtering.
- Task progress display.
- Refresh and logout controls.
- Live API Inspector showing HTTP request activity.
- Loading, error and success messages.

### Project Folder Structure

```text
week-05/
│
├── README.md
│
├── server/
│   ├── package.json
│   ├── .env.example
│   ├── server.cjs
│   └── test-auth.sh
│
└── client/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    │
    └── src/
        ├── App.jsx
        ├── main.jsx
        └── index.css
```

### Prerequisites

- Node.js 22.12 or later.
- npm.
- MongoDB running locally or an appropriately secured development MongoDB instance.
- A terminal or command prompt.

### Installation and Setup

**Step 1: Start the MongoDB service**

Make sure MongoDB is running on:

```text
mongodb://127.0.0.1:27017
```

**Step 2: Configure the backend**

Open a terminal:

```bash
cd week-05/server
npm install
```

Set the MongoDB connection string and generate a development JWT secret:

```bash
export MONGO_URI="mongodb://127.0.0.1:27017/visionspark_auth"

export JWT_SECRET=$(node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))")
```

**Windows PowerShell:**

```powershell
$env:MONGO_URI="mongodb://127.0.0.1:27017/visionspark_auth"

$env:JWT_SECRET=(node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))")
```

**Step 3: Start the backend server**

```bash
npm start
```

The backend runs at:

```text
http://127.0.0.1:3000
```

**Step 4: Start the React frontend**

Open another terminal:

```bash
cd week-05/client
npm install
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

```text
http://localhost:5173
```

The Vite development proxy forwards `/register`, `/login` and `/tasks` requests to the backend.

### REST API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/register` | Public | Register a new user |
| POST | `/login` | Public | Authenticate and receive JWT |
| GET | `/tasks` | Bearer Token | Retrieve the user's tasks |
| POST | `/tasks` | Bearer Token | Create a task |
| PATCH | `/tasks/:id` | Bearer Token | Update a task |
| DELETE | `/tasks/:id` | Bearer Token | Delete a task |

### Example API Requests

**1. Register a user**

```bash
curl -i -X POST http://127.0.0.1:3000/register \
-H "Content-Type: application/json" \
-d '{"email":"student1@rvrjc.ac.in","password":"StrongPassword123!"}'
```

**2. Login**

```bash
curl -i -X POST http://127.0.0.1:3000/login \
-H "Content-Type: application/json" \
-d '{"email":"student1@rvrjc.ac.in","password":"StrongPassword123!"}'
```

The successful login response contains a JWT access token.

**3. Retrieve tasks**

Replace `YOUR_TOKEN` with the token returned by login.

```bash
curl -i http://127.0.0.1:3000/tasks \
-H "Authorization: Bearer YOUR_TOKEN"
```

**4. Create a task**

```bash
curl -i -X POST http://127.0.0.1:3000/tasks \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_TOKEN" \
-d '{"title":"Complete Week 5 assignment","priority":"high"}'
```

**5. Update a task**

```bash
curl -i -X PATCH http://127.0.0.1:3000/tasks/TASK_ID \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_TOKEN" \
-d '{"done":true}'
```

**6. Delete a task**

```bash
curl -i -X DELETE http://127.0.0.1:3000/tasks/TASK_ID \
-H "Authorization: Bearer YOUR_TOKEN"
```

Replace `TASK_ID` with the actual MongoDB task ID.

### Authentication and Authorization Flow

```text
User Registration
       |
       v
Password Validation
       |
       v
bcrypt Password Hashing
       |
       v
MongoDB User Collection
       |
       v
User Login
       |
       v
Password Verification
       |
       v
JWT Token Generation
       |
       v
Authenticated API Request
       |
       v
JWT Verification Middleware
       |
       v
Owner-Scoped MongoDB Query
       |
       v
Private Task Response
```

### API Testing

The project includes a shell script for testing authentication and authorization.

With the backend running, open another terminal:

```bash
cd week-05/server
bash test-auth.sh
```

The script covers:

- User registration.
- Duplicate email registration.
- User login.
- Creating a task with a valid token.
- Registering and logging in a second user.
- Attempting to update another user's task.
- Attempting to delete another user's task.
- Accessing protected routes without a token.
- Invalid MongoDB ObjectId handling.

### Security and Important Notes

- Passwords are stored as bcrypt hashes using a cost factor of 12.
- The JWT access token expires after 15 minutes.
- The client keeps the token in React memory rather than LocalStorage.
- Task queries are restricted using the authenticated user's ID.
- A user cannot access another user's tasks merely by knowing their task ID.
- The `.env.example` file contains placeholder configuration only.
- Never commit actual JWT secrets, passwords or database credentials.
- This is an educational development project and needs additional production security measures such as HTTPS, rate limiting, refresh-token handling and account recovery before public deployment.

### Learning Outcomes

- Understood MongoDB documents and collections.
- Learned Mongoose schemas and models.
- Connected an Express application to MongoDB.
- Implemented user registration and login.
- Learned password hashing using bcrypt.
- Implemented JWT-based authentication.
- Practiced authentication middleware.
- Implemented owner-based authorization.
- Created protected REST API endpoints.
- Connected a React frontend to an Express backend.
- Used environment variables for server configuration.
- Tested authentication and cross-account access restrictions.

---

## Internship Progress Tracker

| Week | Topic | Assignment | Status |
|---|---|---|---|
| Week 1 | HTML, CSS & Tailwind CSS | Responsive Landing Page | Completed |
| Week 2 | JavaScript & JSON | Weather & Study Planner Pro | Completed |
| Week 3 | React.js, Hooks & Routing | Multi-Page Placement Dashboard | Completed |
| Week 4 | Node.js & Express REST APIs | REST API Server with Validation | Completed |
| Week 5 | MongoDB, Mongoose & JWT Auth | Authenticated Full Stack App | Completed |
| Week 6–16 | To be updated | To be updated | Upcoming |

---

## Overall Learning Goals

- Build responsive and user-friendly web interfaces.
- Develop interactive applications using JavaScript and React.
- Understand frontend and backend development.
- Work with databases and REST APIs.
- Implement authentication and authorization.
- Build and deploy full-stack applications.
- Practice Git and GitHub version control.
- Develop real-world projects through weekly assignments.

---

## Author

**Peduri Naveen Kumar**

B.Tech – Information Technology

R.V.R. & J.C. College of Engineering (Autonomous), Guntur

---

*This repository is maintained as part of my 16-week Full Stack Web Development Internship. Each weekly folder contains the corresponding assignment, source code and documentation.*
