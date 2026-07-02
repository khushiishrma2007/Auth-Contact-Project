# 🔐 Auth & Contact Project

A Full Stack Authentication and Contact Management Application developed using **Next.js**, **Node.js**, **Express.js**, **MongoDB**, **JWT**, **bcrypt**, and **Nodemailer**.

This project allows users to register, log in securely, submit contact requests, and receive an automatic acknowledgement email. User credentials and contact information are stored securely in MongoDB.

---

# 🚀 Features

- User Registration (Signup)
- Secure User Login
- Password Hashing using bcrypt
- JWT Authentication
- Contact Us Form
- Store Contact Details in MongoDB
- Automatic Acknowledgement Email
- Responsive User Interface
- Modular Backend Architecture

---

# 🛠️ Tech Stack

## Frontend

- Next.js
- React.js
- Axios
- CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- Nodemailer

---

# 📂 Project Structure

```
auth-contact-project
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── modules
│   │   │   ├── auth
│   │   │   └── contact
│   │   ├── utils
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env.example
│
├── frontend
│   ├── app
│   ├── components
│   ├── services
│   ├── public
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/auth-contact-project.git
```

---

## 2. Install Backend Dependencies

```bash
cd backend
npm install
```

---

## 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 4. Configure Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/authDB

JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_16_character_gmail_app_password
```

---

## 5. Start Backend

```bash
cd backend
npm run dev
```

---

## 6. Start Frontend

```bash
cd frontend
npm run dev
```

The application will run at:

```
Frontend : http://localhost:3000

Backend : http://localhost:5000
```

---

# 📡 API Endpoints

## Authentication

### Register User

```
POST /api/auth/signup
```

### Login User

```
POST /api/auth/login
```

---

## Contact

### Submit Contact Form

```
POST /api/contact
```

---

# 🔄 Application Workflow

1. User signs up.
2. Password is encrypted using bcrypt.
3. User logs in.
4. JWT token is generated.
5. User fills the Contact Form.
6. Contact information is stored in MongoDB.
7. An acknowledgement email is sent automatically using Nodemailer.

---

# 💡 Future Enhancements

- Password Reset
- Email Verification
- User Profile
- Protected Routes
- Admin Dashboard
- Deploy on Vercel and Render
- Docker Support

---

# 👩‍💻 Author

**Khushi Sharma**

---

# ⭐ If you like this project

Feel free to star this repository.