# Simple Blog Application

A beginner-friendly full-stack starter project using Node.js, Express, MongoDB, HTML, CSS and JavaScript.

## 1. Requirements

- Node.js and npm installed
- MongoDB running locally, or a MongoDB Atlas connection string

## 2. Install dependencies

Open a terminal in this project folder and run:

```bash
npm install
```

## 3. Configure environment variables

Copy `.env.example` to a new file named `.env`.

For local MongoDB, the example URI works if MongoDB is running on your computer:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog_app
JWT_SECRET=put_a_long_random_secret_here
```

If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string. Keep `.env` private and do not upload it to GitHub.

## 4. Start the server

Development mode (auto-restarts when files change):

```bash
npm run dev
```

Or normal mode:

```bash
npm start
```

Open this address in your browser:

http://localhost:5000

The frontend is served by Express, so you do not need to open `index.html` directly.

## 5. API endpoints

| Method | Endpoint | Purpose | Login required |
|---|---|---|---|
| GET | `/api/health` | Check server | No |
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Log in and receive JWT | No |
| GET | `/api/blogs` | Get all blogs | No |
| POST | `/api/blogs` | Create a blog | Yes |

### Register request

```json
{
  "name": "Aanya",
  "email": "aanya@example.com",
  "password": "secret123"
}
```

### Login request

```json
{
  "email": "aanya@example.com",
  "password": "secret123"
}
```

The login response includes a JWT token. The frontend stores it in localStorage and sends it on protected requests as:

```text
Authorization: Bearer YOUR_TOKEN
```

### Create blog request

```json
{
  "title": "My First Blog",
  "content": "This is my first blog post."
}
```

## 6. Project structure

```text
blog_app_backend/
├── config/
│   └── db.js
├── middleware/
│   └── auth.js
├── models/
│   ├── Blog.js
│   └── User.js
├── public/
│   ├── app.js
│   ├── index.html
│   └── style.css
├── routes/
│   ├── authRoutes.js
│   └── blogRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Notes

- Passwords are hashed with bcryptjs; plain-text passwords are not stored.
- Creating a blog requires a valid JWT.
- This is a learning starter, not a production-ready deployment. For production, add stronger validation, rate limiting, secure token storage (prefer secure, HttpOnly cookies where appropriate), and stricter CORS settings.
