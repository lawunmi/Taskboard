# 📋 Task Management API

A RESTful API for task management built with Node.js, Express.js, and MongoDB. This API provides full CRUD operations for tasks, user authentication, and categorization

## Features

- User registration & login (JWT authentication)
- CRUD operations for tasks
- Task categorization and deadlines
- User-specific task management

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **File Uploads:** Multer and cloudinary
- **Other Tools:** bcrypt, dotenv, nodemon

---

| Method       | Endpoint              | Description                   | Auth Required |
| ------------ | --------------------- | ----------------------------- | ------------- |
| **User**     |                       |                               |               |
| POST         | `/createUser`         | Register a new user           | No            |
| POST         | `/login`              | Login and get JWT             | No            |
| GET          | `/getUser`            | Fetch user detail             | Yes           |
| PUT          | `/updateUser`         | Update user                   | Yes           |
| PUT          | `/ChangePasssword`    | Change user password          | Yes           |
| **Category** |                       |                               |               |
| POST         | `/createCategory`     | Create new category           | Yes           |
| PUTT         | `/updateCategory/:id` | Update a category             | Yes           |
| DELETE       | `/deleteCategory/:id` | Delete a category             | Yes           |
| GET          | `/getCategories`      | Get all categories for a user | Yes           |
| GET          | `/getCategory/:id`    | Get one category              | Yes           |

src/
│── config/ # DB connection
│── controllers/ # Business logic
│── models/ # Mongoose schemas
│── routes/ # API routes
│── middlewares/ # Authentication
│── utils/ # Helper functions
│── server.js # Server entry point
│── swagger.yaml # Documentation for the APIs
