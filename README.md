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

| Method       | Endpoint                  | Description                   | Auth Required |
| ------------ | ------------------------- | ----------------------------- | ------------- |
| **User**     |                           |                               |               |
| POST         | `/createUser`             | Register a new user           | No            |
| POST         | `/login`                  | Login and get JWT             | No            |
| GET          | `/getUser`                | Fetch user detail             | Yes           |
| PUT          | `/updateUser`             | Update user                   | Yes           |
| PUT          | `/ChangePasssword`        | Change user password          | Yes           |
| **Category** |                           |                               |               |
| POST         | `/createCategory`         | Create new category           | Yes           |
| PUT          | `/updateCategory/:id`     | Update a category             | Yes           |
| DELETE       | `/deleteCategory/:id`     | Delete a category             | Yes           |
| GET          | `/getCategories`          | Get all categories for a user | Yes           |
| GET          | `/getCategory/:id`        | Get one category              | Yes           |
| **Task**     |                           |                               |               |
| POST         | `/newTask`                | Create new task               | Yes           |
| PUT          | `/updateTask/:id`         | Update a task                 | Yes           |
| DELETE       | `/deleteTask/:id`         | Delete a task                 | Yes           |
| GET          | `/getTasks`               | Get all task(s) for a user    | Yes           |
| GET          | `/getTask/:id`            | Get one task                  | Yes           |
| GET          | `/getTasksByCategory/:id` | Get task(s) by category       | Yes           |
| PATCH        | `/updateTaskStatus/:id`   | Update task status            | Yes           |

src/
│── config/ # DB connection
│── controllers/ # Business logic
│── models/ # Mongoose schemas
│── routes/ # API routes
│── middlewares/ # Authentication
│── utils/ # Helper functions
│── server.js # Server entry point
│── swagger.yaml # Documentation for the APIs- URL(localhost:4000/api-docs)
