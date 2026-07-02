# Authentication System 🔐

A modern Full-Stack Authentication System built with Node.js, Express.js, MongoDB Atlas, JWT, HTML, CSS, and JavaScript. This project demonstrates secure user authentication, password encryption, JWT-based authorization, and a responsive user dashboard.

## ✨ Features

- 🔐 User Registration
- 🔑 Secure Login
- 🔒 Password Hashing using bcrypt
- 🛡 JWT Authentication
- 👤 User Dashboard
- 📋 User Profile Card
- 📅 Login Date & Time
- 🚪 Logout Functionality
- ☁ MongoDB Atlas Database
- 📱 Responsive UI

## 🛠 Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript (ES6)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Authentication**
- JSON Web Token (JWT)
- bcrypt.js

**Tools**
- Postman
- VS Code
- Git & GitHub

## 📂 Project Structure

```
auth-system/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── admin.html
│   ├── style.css
│   ├── app.js
│   └── auth.js
│
└── README.md
```

## ⚙️ Installation

**1. Clone the repository**
```bash
git clone https://github.com/zeinab-nasser03/auth-system.git
```

**2. Navigate to the project**
```bash
cd auth-system
```

**3. Install backend dependencies**
```bash
cd backend
npm install
```

**4. Create a `.env` file**
```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

**5. Start the server**
```bash
npm run dev
```
The backend will run on:
```
http://localhost:5000
```

**6. Run the frontend**

Open `index.html`

## 📚 API Endpoints

**Register**
```
POST /api/auth/register
```

**Login**
```
POST /api/auth/login
```

## 🔐 Authentication Flow

1. User registers a new account.
2. Password is encrypted using bcrypt.
3. User logs in.
4. The server generates a JWT token.
5. The token is stored in Local Storage.
6. The dashboard displays the authenticated user's information.
7. User can securely log out.

## 📊 Dashboard

The dashboard includes:
- 👤 User Profile Card
- 📧 Email
- 🛡 User Role
- 📅 Login Date & Time
- 🚪 Logout Button

## 🗄 Database

User information is stored securely in MongoDB Atlas.

Example document:
```json
{
    "_id": "...",
    "name": "John Doe",
    "email": "john@gmail.com",
    "password": "Encrypted Password",
    "role": "user"
}
```

Passwords are never stored in plain text.

## 🚀 Future Improvements

- ✉ Email Verification
- 🔄 Forgot Password
- 🔐 Reset Password
- 👤 Edit Profile
- 📷 Profile Picture Upload
- 🌙 Dark Mode
- 👑 Admin Dashboard
- 📈 Login History
- 🔔 Toast Notifications
- 📱 Progressive Web App (PWA)

## 👨‍💻 Author

**Zeinab Nasser**
- GitHub: https://github.com/zeinab-nasser03
- LinkedIn: https://linkedin.com/in/zeinab-nasser-zn

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ Star on GitHub!