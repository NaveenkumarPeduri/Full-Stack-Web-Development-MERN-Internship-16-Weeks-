# Full Stack Web Development – MERN Internship (16 Weeks)

This repository contains my weekly assignments and practical projects completed during a **16-week Full Stack Web Development Internship**.

The internship focuses on building responsive user interfaces, developing interactive web applications, creating backend services, integrating databases and deploying full-stack applications using modern web technologies.

## Technologies Covered

- HTML5, CSS3 and Tailwind CSS
- JavaScript (ES6+)
- React.js and React Router
- Node.js and Express.js
- MongoDB and PostgreSQL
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
└── week-04/
    ├── package.json
    ├── package-lock.json
    ├── validation.cjs
    ├── app.cjs
    ├── server.cjs
    ├── test-api.sh
    ├── README.md
    └── index.html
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

- Responsive navigation bar
- Hero section with a call-to-action
- Technical event cards
- Membership registration form (frontend mockup)
- Contact information section
- Responsive layout for different screen sizes
- Semantic HTML structure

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

### Project Features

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

**Note:** The included HTML dashboard currently uses LocalStorage for its registration data and simulates API activity in its interface. The Express API is a separate backend and is tested using the supplied cURL script; the UI is not yet connected to the API.

### Project Folder Structure

```text
week-04/
│
├── package.json
├── package-lock.json
│
├── validation.cjs
├── app.cjs
├── server.cjs
│
├── test-api.sh
├── README.md
└── index.html
```

**File Description**

| File             | Purpose                                         |
| ---------------- | ----------------------------------------------- |
| `package.json`   | Project configuration and dependencies          |
| `validation.cjs` | Registration input validation and query parsing |
| `app.cjs`        | Express application and REST API routes         |
| `server.cjs`     | Starts the API server                           |
| `test-api.sh`    | Tests API endpoints using cURL                  |
| `index.html`     | Event registration dashboard UI                 |
| `README.md`      | Project documentation                           |

### Installation and Setup

**Step 1: Navigate to the project folder**

```bash
cd week-04
```

**Step 2: Install dependencies**

```bash
npm install
```

**Step 3: Start the Express server**

```bash
npm start
```

The API server runs at:

```text
http://127.0.0.1:3000
```

### REST API Endpoints

| Method | Endpoint             | Description                     | Success Status |
| ------ | -------------------- | ------------------------------- | -------------- |
| GET    | `/events`            | Get available event information | 200            |
| GET    | `/registrations`     | Get all registrations           | 200            |
| GET    | `/registrations/:id` | Get a registration by ID        | 200            |
| POST   | `/registrations`     | Create a new registration       | 201            |
| PATCH  | `/registrations/:id` | Update registration details     | 200            |
| DELETE | `/registrations/:id` | Delete a registration           | 204            |

### Example API Requests

**1. Get all events**

```bash
curl -i http://127.0.0.1:3000/events
```

**2. Create a registration**

```bash
curl -i -X POST http://127.0.0.1:3000/registrations \
-H "Content-Type: application/json" \
-d '{"attendeeName":"Asha Rao","rollNumber":"Y23IT001","eventCode":"JM-WEB-26","attended":false}'
```

**3. Get all registrations**

```bash
curl -i http://127.0.0.1:3000/registrations
```

**4. Filter registrations by event**

```bash
curl -i "http://127.0.0.1:3000/registrations?eventCode=JM-WEB-26&limit=10&offset=0"
```

**5. Update attendance**

```bash
curl -i -X PATCH http://127.0.0.1:3000/registrations/REGISTRATION_ID \
-H "Content-Type: application/json" \
-d '{"attended":true}'
```

Replace `REGISTRATION_ID` with an actual registration ID returned by the POST request.

**6. Delete a registration**

```bash
curl -i -X DELETE http://127.0.0.1:3000/registrations/REGISTRATION_ID
```

### API Testing

Open a second terminal while the server is running:

```bash
cd week-04
npm run test:curl
```

The test script checks:

- Event listing.
- Successful registration creation.
- Registration filtering.
- Attendance updates.
- Invalid JSON.
- Wrong field types.
- Invalid roll number format.
- Unknown fields.
- Missing registration IDs.
- Successful deletion.
- Repeated deletion.

### HTTP Status Codes

| Status Code | Meaning               | Example                         |
| ----------- | --------------------- | ------------------------------- |
| 200         | OK                    | Retrieve or update registration |
| 201         | Created               | New registration                |
| 204         | No Content            | Successful deletion             |
| 400         | Bad Request           | Invalid input or JSON           |
| 404         | Not Found             | Missing registration or route   |
| 413         | Payload Too Large     | Oversized request body          |
| 500         | Internal Server Error | Unexpected server failure       |

### Important Limitations

- **No Database Persistence:** Registrations are stored in an in-memory JavaScript `Map`. Data is cleared when the server restarts.
- **No Authentication:** The API does not currently implement login or authorization.
- **Frontend Integration:** The HTML dashboard uses LocalStorage and is not yet connected to the Express backend.
- **Local Development:** The server listens on `127.0.0.1` for local testing.

### Learning Outcomes

- Understood the Node.js runtime and asynchronous I/O.
- Learned to create a server using Express 5.
- Practiced REST API design.
- Implemented GET, POST, PATCH and DELETE operations.
- Learned middleware and request-body parsing.
- Implemented server-side validation.
- Practiced HTTP status codes and JSON responses.
- Handled malformed JSON and API errors.
- Used cURL to test API endpoints.
- Understood in-memory data storage and its limitations.

---

## Internship Progress Tracker

| Week      | Topic                       | Assignment                      | Status    |
| --------- | --------------------------- | ------------------------------- | --------- |
| Week 1    | HTML, CSS & Tailwind CSS    | Responsive Landing Page         | Completed |
| Week 2    | JavaScript & JSON           | Weather & Study Planner Pro     | Completed |
| Week 3    | React.js, Hooks & Routing   | Multi-Page Placement Dashboard  | Completed |
| Week 4    | Node.js & Express REST APIs | REST API Server with Validation | Completed |
| Week 5–16 | To be updated               | To be updated                   | Upcoming  |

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
