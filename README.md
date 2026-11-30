# 🎓 EduPulse – Student Report Management System

**EduPulse** is a full-stack Student Report Management System designed to simplify academic management for students, parents, and teachers through a modern, interactive, and user-friendly web interface.

It provides a centralized platform for monitoring academic performance, attendance, marks, deadlines, events, communication, and fee payments.

---

## ✨ Features

- **Role-Based Authentication:** Separate login access for Students, Parents, and Teachers.
- **Interactive Dashboard:** Academic overview with statistics and performance charts.
- **Performance Analytics:** Subject-wise marks and performance trends.
- **Attendance Management:** Monthly attendance overview.
- **Marks & Results:** Internal, external, total marks, and grades.
- **Fees & Payments:** Fee breakdown, Razorpay Test Mode integration, and payment history.
- **Deadline Management:** Add, track, and manage academic deadlines.
- **Events & Certificates:** Display upcoming events and achievements.
- **Parent–Teacher Communication:** Interactive messaging interface.
- **Profile Management:** View account information.
- **Light and Dark Themes:** Switch between visual themes.
- **Responsive Interface:** Clean and user-friendly design.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| React.js | Frontend development |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | Backend API |
| JSON | Local file-based data storage |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Chart.js | Academic data visualization |
| Razorpay | Test payment integration |

---

## 📁 Project Structure

```text
student-report-management-react/
│
├── server/
│   ├── data/
│   │   └── db.json
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── src/
│   ├── components/
│   │   ├── Auth.jsx
│   │   ├── Pages.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   └── ChartPanel.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── data.js
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- Visual Studio Code
- Google Chrome or another modern browser

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project directory

```bash
cd student-report-management-react
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Install backend dependencies

```bash
cd server
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `server` folder.

Use the following configuration:

```env
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_ORIGIN=http://localhost:5173

RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
```

Replace the placeholder values with your own credentials.

**Security:** Never upload your actual `.env` file or Razorpay secret keys to GitHub.

### 6. Initialize demo accounts

After the demo seeder is included in the project, run:

```bash
node seed.js
```

This initializes the demonstration accounts in the local database.

### 7. Start the backend server

While inside the `server` directory, run:

```bash
npm run dev
```

Backend API:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

Keep the backend terminal running.

### 8. Start the frontend

Open another terminal in the main project directory:

```bash
npm run dev
```

Frontend application:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

---

## 🔐 Login and Account Registration

### Live Application
https://edupulse-frontend-vpmf.onrender.com

### How to Create an Account

1. Open the EduPulse website.
2. Click **Create an account** on the login page.
3. Select your account type: Student, Parent, or Teacher.
4. Enter your full name.
5. Create a username and password.
6. Click **Create account**.
7. Return to the login page.
8. Sign in using your registered username, password, and account type.

### Important Notes

- New users should create an account before logging in.
- Use the same account type selected during registration.
- Demo accounts may need to be recreated if the database is reset.
- Keep your login credentials secure.
---

## 💳 Razorpay Payment Integration

EduPulse includes Razorpay Test Mode integration to demonstrate online fee payments.

### Features

- Razorpay order creation.
- Secure payment signature verification.
- Payment status handling.
- Verified payment history.
- Test payment transactions.

### 🧪 Razorpay Test Payment Instructions

1. Log in to EduPulse.
2. Open **Fees & Payments**.
3. Click **Pay ₹2,500**.
4. Select an available test payment method.
5. Use the test credentials provided in Razorpay documentation.
6. Complete the simulated payment verification.
7. Check the payment confirmation and transaction history in EduPulse.

**Important:**

- Use Razorpay Test Mode credentials only.
- Test transactions do not charge real money.
- OTP requirements depend on the selected test payment method.
- Never share your Razorpay Key Secret.

Official documentation:

https://razorpay.com/docs/payments/payments/test-card-upi-details/

**Note:** The current fee structure uses illustrative sample data. The payment backend currently creates orders for a fixed ₹2,500 amount. It is an academic demonstration, not a production fee-management system.

---

## 🔒 Security

EduPulse includes the following security measures:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected backend API routes.
- Server-side Razorpay payment signature verification.
- Environment variables for sensitive credentials.
- Git ignore rules for local secrets and private database files.

Never commit `.env`, private database files, or API secrets to a public repository.

---

## 📌 Project Purpose

EduPulse demonstrates the practical implementation of:

- Frontend web development.
- Backend API development.
- Role-based authentication.
- Database operations.
- Academic data visualization.
- Payment gateway integration.
- Full-stack application development.

It brings essential academic management features together in one platform.

---

## 👨‍💻 Project Information

**Project Name:** EduPulse – Student Report Management System

**Project Type:** Full-Stack Web Application

**Project Status:** Academic Demonstration Project

**Developer:** Student Project

---

<p align="center">

**🎓 EduPulse – Smart Academic Management Made Simple.**

</p>
