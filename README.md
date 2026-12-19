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
└── week-03/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── README.md
    └── src/
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ApplicationForm.jsx
        │   └── ApplicationItem.jsx
        │
        ├── pages/
        │   ├── Overview.jsx
        │   ├── Applications.jsx
        │   ├── Profile.jsx
        │   └── NotFound.jsx
        │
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
- Filter applications by status:
  - All
  - Applied
  - Interview
  - Selected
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
- Shared application data managed in the parent `App.jsx` component.
- Controlled form inputs using `useState`.
- `useEffect` for LocalStorage synchronization and page title updates.
- Immutable updates using `map()` and `filter()`.
- Stable application IDs using `crypto.randomUUID()`.
- Derived dashboard statistics instead of duplicated state.
- Application data persistence using LocalStorage.

### Project Folder Structure

```text
week-03/
│
├── index.html
├── package.json
├── vite.config.js
├── README.md
│
└── src/
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ApplicationForm.jsx
    │   └── ApplicationItem.jsx
    │
    ├── pages/
    │   ├── Overview.jsx
    │   ├── Applications.jsx
    │   ├── Profile.jsx
    │   └── NotFound.jsx
    │
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

### Installation and Setup

**Step 1: Navigate to the project folder**

```bash
cd week-03
```

**Step 2: Install dependencies**

```bash
npm install
```

**Step 3: Start the development server**

```bash
npm run dev
```

**Step 4: Open the application**

Visit the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Production Build

To create a production-ready build:

```bash
npm run build
```

To preview the production build:

```bash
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

### Important Deployment Note

This project uses `BrowserRouter`. When deploying the application, configure the hosting platform to serve `index.html` for valid client-side routes such as `/applications` and `/profile`. This allows direct navigation and page refresh to work correctly.

---

## Internship Progress Tracker

| Week | Topic | Assignment | Status |
|---|---|---|---|
| Week 1 | HTML, CSS & Tailwind CSS | Responsive Landing Page | Completed |
| Week 2 | JavaScript & JSON | Weather & Study Planner Pro | Completed |
| Week 3 | React.js, Hooks & Routing | Multi-Page Placement Dashboard | Completed |
| Week 4 | To be updated | To be updated | Upcoming |
| Week 5–16 | To be updated | To be updated | Upcoming |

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
