# Weather & Study Planner Pro (Week 2 Deliverable)

> **Disclaimer:** Weather readings are loaded from local static JSON fixtures (`weather-guntur.json`, `weather-hyderabad.json`). They are simulated test data, not a live weather forecast.

## Enhancements Included
- **Weather Dashboard:** Temperature hero display, dynamic weather icon, humidity/wind badges, loading & error states, and `AbortController` race-condition protection.
- **Task Manager:** Priorities (`High`, `Medium`, `Low`), keyword search, completion progress bar, **Clear Completed**, **Undo Delete** toast notifications, and **Dark/Light Mode** persistence.
- **Unit Tests (`test.html`):** Covers empty arrays, filtering by status and search query, immutability, and `localStorage` schema validation.

## How to Run
1. Extract this folder and open a terminal inside `week-2-pro-v2/`.
2. Start a local server:
   ```bash
   npx --yes http-server . -p 8080 -c-1
   ```
3. Visit `http://127.0.0.1:8080` for the app and `http://127.0.0.1:8080/test.html` for the automated unit tests.
# Full-Stack-Web-Development-MERN-Internship-16-Weeks-

# 🚀 16-Week Full Stack Web Development Internship

Welcome to my **16-Week Full Stack Web Development Internship** repository!

This repository documents my learning journey, weekly assignments, practical implementations, and project deliverables throughout the internship.

The internship focuses on building modern, responsive, and scalable web applications using the MERN Stack and Next.js, covering frontend development, backend development, database management, authentication, API integration, and deployment.

## 🎯 Internship Objectives

- Develop responsive and user-friendly web interfaces.
- Understand modern JavaScript (ES6+) concepts.
- Build dynamic frontend applications using React.js and Next.js.
- Develop RESTful APIs using Node.js and Express.js.
- Work with MongoDB and PostgreSQL databases.
- Implement secure authentication and authorization using JWT.
- Integrate payment gateways such as Razorpay.
- Develop real-time applications such as chat systems.
- Understand Docker and application deployment.
- Build practical, production-oriented full-stack projects.

## 🛠️ Technologies Covered During the Internship

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Tailwind CSS |
| Programming Language | JavaScript (ES6+) |
| Frontend Frameworks | React.js, Next.js |
| Backend | Node.js, Express.js |
| Databases | MongoDB, PostgreSQL |
| Authentication | JWT |
| Payment Integration | Razorpay |
| Real-Time Applications | Real-Time Chat |
| Containerization | Docker |
| Version Control | Git and GitHub |

---

# 📅 Weekly Internship Deliverables

## ✅ Week 1 – Responsive Landing Page Development

### Project: College Technical Club Landing Page

### 📌 Project Overview

The first week's assignment focused on designing and developing a responsive landing page for a college technical club using HTML5 and Tailwind CSS.

The objective was to understand the fundamentals of web development, semantic HTML structure, responsive layouts, CSS Flexbox, CSS Grid, and form design.

The landing page represents a college technical community named **Apex Developers Club**, providing information about club activities, upcoming events, membership registration, and contact details.

### 🎯 Objectives

- Understand HTML5 document structure.
- Implement semantic HTML elements.
- Design responsive navigation using Flexbox.
- Create responsive event cards using CSS Grid.
- Develop a student membership form.
- Design a contact information section.
- Apply Tailwind CSS utility classes.
- Improve accessibility and responsiveness.

### 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| Tailwind CSS | Styling and responsive design |
| CSS Flexbox | Navigation and flexible layouts |
| CSS Grid | Responsive event cards |
| Visual Studio Code | Code editing |
| Git and GitHub | Version control |

### ✨ Key Features

**1. Responsive Navigation Bar**
- Apex Developers Club branding.
- Navigation links for Events, Join Club, and Contact.
- Flexible alignment using Flexbox.

**2. Hero Section**
- Introduction to the technical club.
- Club activities and objectives.
- Apply for Membership button.
- Responsive two-column layout.

**3. Upcoming Events Section**

Includes four sample technical events:

- Accessible Web Foundations.
- Open-Source Contribution Night.
- Linux & Self-Hosting Basics.
- Student Project Showcase.

**4. Club Membership Form**
- Full Name field.
- College Email field.
- Registration button.
- HTML5 form validation.

**Note:** The membership form is a static frontend mockup. Submitted registration information is not stored in a database or sent to a backend server.

**5. Contact Information**
- Club contact email.
- Club room information.
- Student coordinator office hours.

**6. Accessibility and Responsive Design**
- Semantic HTML elements.
- Proper form labels.
- Keyboard-visible focus indicators.
- Skip-to-main-content navigation link.
- Responsive layouts for mobile, tablet, and desktop.

### 📂 Project Structure

```text
week-01/
│
├── index.html
├── input.css
├── output.css
├── package.json
└── package-lock.json
```

### ⚙️ Installation and Execution

**Step 1: Navigate to the project folder**

```bash
cd week-01
```

**Step 2: Install dependencies**

```bash
npm install
```

**Step 3: Generate Tailwind CSS**

```bash
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

**Step 4: Run the application**

Open `index.html` in your browser.

### 📚 Concepts Learned

- HTML5 structure and semantic elements.
- Tailwind CSS utility-first styling.
- Responsive web design.
- CSS Flexbox and Grid.
- HTML5 form elements and validation.
- Web accessibility.
- Project organization and Git workflow.

### 🎓 Learning Outcome

Successfully designed and developed a responsive college technical club landing page using HTML5 and Tailwind CSS.

This assignment strengthened my frontend development fundamentals and understanding of responsive, accessible, and user-friendly web interfaces.

---

## ✅ Week 2 – JavaScript ES6+ & Async Programming

### Project: Interactive Weather & Task Management App

### 📌 Project Overview

The second week's assignment focused on modern JavaScript (ES6+) concepts, asynchronous programming, DOM manipulation, event handling, Fetch API, JSON processing, and browser-based application state management.

Developed an interactive browser-based Weather and Study Planner application that loads simulated weather information from local JSON fixtures and provides task management functionality for organizing daily study activities.

### 🎯 Objectives

- Understand JavaScript ES6+ features.
- Work with variables, functions, objects, and modules.
- Implement DOM manipulation and event handling.
- Understand Promises, Async/Await, and the JavaScript Event Loop.
- Fetch and process JSON data asynchronously.
- Manage application state and dynamically update the UI.
- Implement error handling and request cancellation.
- Store non-sensitive application data using Local Storage.
- Write and execute JavaScript unit tests.

### 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive interface and styling |
| JavaScript ES6+ | Application logic |
| Fetch API | Asynchronous weather data loading |
| JSON | Local weather fixtures |
| Local Storage | Task and theme persistence |
| AbortController | Cancel previous weather requests |
| Node.js and npm | Development environment |
| http-server | Local development server |

### ✨ Key Features

**1. Weather Dashboard**
- Load simulated weather information for Guntur and Hyderabad.
- Display temperature and weather conditions.
- Dynamic weather information.
- Loading indicators and error messages.
- Refresh and retry functionality.
- Request cancellation using AbortController.

**2. Study Task Management**
- Add new study tasks.
- Assign High, Medium, and Low priorities.
- Mark tasks as completed or open.
- Delete individual tasks.
- Undo recently deleted tasks.
- Clear all completed tasks.

**3. Task Filtering and Searching**
- View all tasks.
- Filter open tasks.
- Filter completed tasks.
- Search tasks using keywords.
- Display task completion statistics and progress percentage.

**4. Local Storage Persistence**
- Save tasks using JSON.stringify().
- Retrieve tasks using JSON.parse().
- Validate stored records.
- Handle invalid stored data.
- Preserve the selected theme.

**5. Dark and Light Mode**
- Switch between dark and light themes.
- Save the selected theme in Local Storage.

**6. Error Handling and Validation**
- Handle missing weather fixture files.
- Handle malformed JSON responses.
- Validate weather data.
- Handle invalid stored task records.
- Display loading and error states.

### 📂 Project Structure

```text
week-02/
│
├── index.html
├── app.js
├── weather-guntur.json
├── weather-hyderabad.json
├── test.html
└── README.md
```

### 📚 JavaScript Concepts Covered

- Variables: let and const.
- Primitive and reference data types.
- Functions and arrow functions.
- Destructuring and spread operators.
- Template literals.
- ES Modules.
- Scope and closures.
- DOM manipulation.
- Event listeners and event handling.
- Array methods: map(), filter(), find(), and reduce().
- Promises and Async/Await.
- Fetch API and JSON processing.
- Try, Catch, and Finally.
- JavaScript Event Loop and microtasks.
- AbortController and request cancellation.
- Local Storage and data validation.

### ⚙️ Installation and Execution

**Prerequisites:**
- Node.js installed.
- npm package manager.
- Visual Studio Code or another code editor.

**Step 1: Navigate to the project folder**

```bash
cd week-02
```

**Step 2: Start the local development server**

```bash
npx --yes http-server . -p 8080 -c-1
```

**Step 3: Open the application**

```text
http://127.0.0.1:8080
```

**Step 4: Access the automated testing page**

```text
http://127.0.0.1:8080/test.html
```

### 🧪 Testing and Validation

- Tested weather fixture loading.
- Verified task creation and completion.
- Tested task filtering and searching.
- Checked asynchronous Fetch API operations.
- Tested missing files and invalid JSON responses.
- Validated task data and Local Storage handling.
- Executed JavaScript unit tests.

### ⚠️ Important Note

The weather information is loaded from local static JSON fixtures. The displayed temperature and weather conditions are simulated sample data and do not represent a real-time weather forecast.

### 🎓 Learning Outcomes

Through this assignment, I gained practical experience in modern JavaScript development, asynchronous programming, browser APIs, application state management, data persistence, and error handling.

I also learned how to build interactive applications that respond to user actions while handling asynchronous operations without blocking the browser interface.

---

# 📊 Internship Progress Tracker

| Week | Assignment / Project | Technologies | Status |
|---|---|---|---|
| Week 1 | Responsive Landing Page | HTML5, Tailwind CSS | ✅ Completed |
| Week 2 | Interactive Weather & Task App | JavaScript ES6+, Fetch API, JSON | ✅ Completed |
| Week 3 | Upcoming Assignment | To be updated | ⏳ Upcoming |
| Week 4 | Upcoming Assignment | To be updated | ⏳ Upcoming |
| Week 5–16 | Weekly Assignments and Full-Stack Projects | MERN Stack, Next.js | ⏳ Upcoming |

---

# 📁 Repository Structure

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
└── week-02/
    ├── index.html
    ├── app.js
    ├── weather-guntur.json
    ├── weather-hyderabad.json
    ├── test.html
    └── README.md
```

---

# 👨‍💻 About This Repository

This repository serves as a record of my 16-week Full Stack Web Development Internship journey.

It includes:

- Weekly assignments and practical implementations.
- Source code and project documentation.
- Technologies and concepts learned.
- Testing and validation.
- Progressive development of frontend and backend skills.

I will continue updating this repository with new assignments, projects, and learning experiences throughout the internship.

## 🚀 My Internship Journey

**Learning. Building. Practicing. Improving.**

One week at a time, moving towards becoming a Full Stack Web Developer!
