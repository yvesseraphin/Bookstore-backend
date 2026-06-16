# Bookstore API - Mugisha's Bookstore, Kigali

A clean, modular REST API built using **Express.js** and **Mongoose (MongoDB)** to manage inventory for Mugisha's bookstore in Kigali.

---

## Features
- **Create**: Add a new book to the inventory with title, author, and price validation.
- **Read**: Fetch the complete library or retrieve a specific book details using its ID.
- **Update**: Modify details of an existing book by its ID.
- **Delete**: Remove books from the database.
- **Error Handling**: Centralized global error handling that safely processes invalid ObjectIDs (returning 404s) and database validator constraints (returning 400s).

---

## Directory Structure
The codebase follows standard software development practices and is modularized to ensure maintainability:

```
d:\Bookstore\
├── config/
│   └── db.js              # Database connection helper using Mongoose
├── controllers/
│   └── bookController.js  # Request handlers for Book CRUD operations
├── models/
│   └── Book.js            # Mongoose Schema/Model for Book details
├── routes/
│   └── bookRoutes.js      # REST API route mappings
├── middleware/
│   └── errorHandler.js    # Centralized global error handler
├── .env                   # Local configuration file (Ignored in git)
├── .env.example           # Example local configuration file
├── .gitignore             # Standard gitignore rule definitions
├── app.js                 # Express application initialization & middleware registration
├── server.js              # Entry point connecting DB and starting HTTP listener
└── package.json           # Project metadata, dependencies and scripts
```

---

## Prerequisites
Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (running locally or on MongoDB Atlas)

---

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Add the file `.env` in root directory
   ```bash
   New-Item -Path . -Name ".env" -ItemType "file"
   ```
   Update values in `.env` if your MongoDB configuration is different:
   - `PORT`: Server port (default: 3000)
   - `MONGODB_URI`: Connection string (default: `mongodb://127.0.0.1:27017/bookstore`)

3. **Start the application**:
   - **Development mode** (with hot-reloading via Nodemon):
     ```bash
     npm run dev
     ```
   - **Production mode**:
     ```bash
     npm run start
     ```

---

## API Documentation

### 1. Create a Book
- **Endpoint**: `POST /api/books`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "title": "A Walk in the Kigali Hills",
    "author": "Mugisha",
    "price": 25.50
  }
  ```
- **Success Response** (`201 Created`):
  ```json
  {
    "success": true,
    "data": {
      "_id": "6a3109c788b0317a7ebb337d",
      "title": "A Walk in the Kigali Hills",
      "author": "Mugisha",
      "price": 25.5,
      "createdAt": "2026-06-16T08:30:47.012Z",
      "updatedAt": "2026-06-16T08:30:47.012Z",
      "__v": 0
    }
  }
  ```
- **Validation Error Response** (`400 Bad Request`):
  ```json
  {
    "success": false,
    "error": "Please add a price"
  }
  ```

### 2. Get All Books
- **Endpoint**: `GET /api/books`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "_id": "6a3109c788b0317a7ebb337d",
        "title": "A Walk in the Kigali Hills",
        "author": "Mugisha",
        "price": 25.5,
        "createdAt": "2026-06-16T08:30:47.012Z",
        "updatedAt": "2026-06-16T08:30:47.012Z",
        "__v": 0
      }
    ]
  }
  ```

### 3. Get Single Book by ID
- **Endpoint**: `GET /api/books/:id`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": {
      "_id": "6a3109c788b0317a7ebb337d",
      "title": "A Walk in the Kigali Hills",
      "author": "Mugisha",
      "price": 25.5,
      "createdAt": "2026-06-16T08:30:47.012Z",
      "updatedAt": "2026-06-16T08:30:47.012Z",
      "__v": 0
    }
  }
  ```
- **Error Response (Not Found)** (`404 Not Found`):
  ```json
  {
    "success": false,
    "error": "Book not found"
  }
  ```

### 4. Update Book
- **Endpoint**: `PUT /api/books/:id`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "price": 29.99
  }
  ```
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": {
      "_id": "6a3109c788b0317a7ebb337d",
      "title": "A Walk in the Kigali Hills",
      "author": "Mugisha",
      "price": 29.99,
      "createdAt": "2026-06-16T08:30:47.012Z",
      "updatedAt": "2026-06-16T08:30:48.115Z",
      "__v": 0
    }
  }
  ```

### 5. Delete Book
- **Endpoint**: `DELETE /api/books/:id`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "message": "Book deleted successfully",
    "data": {}
  }
  ```
