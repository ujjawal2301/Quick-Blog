# QuickBlog — AI-Powered Blogging Platform

QuickBlog is a full-stack blogging platform built using the MERN stack. It allows users to create, publish, and manage their own blog posts while giving readers a simple interface to explore articles, search by keywords, filter by categories, and interact through comments.

The platform also includes a separate admin dashboard for managing blog content and monitoring publishing activity. Google Gemini AI helps users generate blog content, while Cloudinary handles image storage.

## Live Demo

**Live Application:** https://quick-blog-lc9n.onrender.com

**GitHub Repository:** https://github.com/ujjawal2301/Quick-Blog

## Features

### User Features
- User registration and login.
- Secure password hashing and JWT-based authentication.
- Create and manage personal blog posts.
- Publish and unpublish blog posts.
- Delete personal blog posts.
- View personal blog statistics and recent activity.
- Browse published blogs.
- Search blogs and filter them by category.
- Read complete blog articles.
- Add comments to blog posts.
- Responsive interface for mobile, tablet, and desktop.

### Admin Features
- Separate admin login.
- Dedicated admin dashboard.
- View all blog posts.
- Create blog posts.
- Publish and unpublish any blog.
- Delete blog posts.
- View dashboard statistics, including total blogs, published blogs, and drafts.
- View recent blog activity.

### AI-Powered Content Generation
- Generate blog content using Google Gemini.
- Enter a topic and use AI assistance to speed up the writing process.

### Rich Text Editing and Image Uploads
- Quill rich-text editor for blog content.
- Upload blog cover images.
- Cloudinary integration for image storage and delivery.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Quill
- Motion
- React Hot Toast
- Moment.js

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Multer
- Cloudinary
- Google Gemini API
- CORS

### Database and External Services
- MongoDB Atlas — Database hosting
- Cloudinary — Image storage
- Google Gemini — AI-powered content generation
- Render — Application deployment

## Project Structure

```text
Quick-Blog/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── ...
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── configs/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Getting Started

Follow these instructions to run QuickBlog locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB database
- Cloudinary account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/ujjawal2301/Quick-Blog.git
cd Quick-Blog
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=3000

JWT_SECRET=your_jwt_secret

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

MONGODB_URI=your_mongodb_connection_string

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

GEMINI_API_KEY=your_gemini_api_key

CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `client` directory:

```env
VITE_BASE_URL=http://localhost:3000
```

**Important:** Replace all placeholder values with your own credentials. Never commit either `.env` file to GitHub.

### 5. Run the Application

Start the backend:

```bash
cd server
npm run server
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

The application should now be available at:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:3000
```

## API Documentation

The backend exposes REST API endpoints under `/api`.

### User Authentication

| Method | Endpoint             | Description            |
|--------|----------------------|------------------------|
| POST   | `/api/user/register` | Register a new user    |
| POST   | `/api/user/login`    | Login an existing user |

### Admin Authentication and Dashboard

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/dashboard` | Get admin dashboard statistics |
| GET | `/api/admin/blogs` | Get all blogs for admin management |

Admin dashboard endpoints require admin authentication.

### Blog Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/blog/all` | Get all published blogs |
| GET | `/api/blog/:blogId` | Get a blog by ID |
| GET | `/api/blog/my-blogs` | Get the logged-in user's blogs |
| POST | `/api/blog/add` | Create a blog |
| POST | `/api/blog/delete` | Delete a blog |
| POST | `/api/blog/toggle-publish` | Publish or unpublish a blog |
| POST | `/api/blog/generate` | Generate blog content using AI |

Blog creation uses `multipart/form-data` because it supports cover image uploads.

### Comment Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/blog/comments` | Get comments for a blog |
| POST | `/api/blog/add-comment` | Add a comment to a blog |

Adding comments requires authentication.

## Authentication and Authorization

QuickBlog uses JWT-based authentication.

### Regular Users
- Users register and log in using their email and password.
- Passwords are hashed using bcryptjs.
- JWT tokens are used to authenticate protected requests.
- Users can manage their own blog posts.

### Admin
- Admin credentials are configured using environment variables.
- Admin authentication uses a separate login endpoint.
- Admin tokens are verified using dedicated middleware.
- Admins can manage all blog posts.

Separate authentication middleware helps enforce access permissions for users and administrators.

## Database Models

The application uses MongoDB with Mongoose.

The main data models include:

- **User:** Stores user account information, credentials, and role.
- **Blog:** Stores blog title, subtitle, description, category, cover image, author, and publishing status.
- **Comment:** Stores comments associated with blog posts.

## Deployment

QuickBlog uses environment variables to configure its production services.

The application is deployed using Render, with MongoDB Atlas for database hosting and Cloudinary for image storage.

For production deployment, configure the following:

- Backend environment variables on the hosting platform.
- `CLIENT_URL` with the deployed frontend origin.
- `VITE_BASE_URL` with the deployed backend API base URL.
- MongoDB Atlas connection string.
- Cloudinary credentials.
- Gemini API key.
- A strong JWT secret and admin credentials.

Never expose private API keys or credentials in frontend code or public repositories.

## Future Improvements

Potential improvements for future versions include:

- Edit existing blog posts.
- User profile management.
- Richer blog discovery and recommendations.
- Pagination for blog listings.
- Improved SEO and metadata.
- Additional dashboard analytics.

## Author

**Ujjawal**

- GitHub: https://github.com/ujjawal2301

---

Built with ❤️ using the MERN stack.