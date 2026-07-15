# Bookstore REST API

A modular, production-ready RESTful API for managing a bookstore inventory, built with Node.js, Express.js, and MongoDB (Mongoose). Designed with clean architecture principles, centralized error handling, and interactive API documentation via Swagger UI.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (v18+) |
| Framework | Express.js v5 |
| Database | MongoDB |
| ODM | Mongoose v9 |
| Environment | dotenv |
| Dev Server | Nodemon |
| API Docs | Swagger UI Express |

---

## Features

- **Full CRUD** — Create, Read, Update, and Delete book records
- **Dual update methods** — Supports both `PUT` and `PATCH` on update endpoints
- **Input Validation** — Schema-level field validation with descriptive error messages
- **Centralized Error Handling** — A single global error handler covers:
  - Invalid MongoDB ObjectIDs (returns `404`)
  - Mongoose validation failures (returns `400`)
  - Duplicate key conflicts (returns `400`)
  - Generic server errors (returns `500`)
- **Interactive API Docs** — Swagger UI available at `/api-docs`
- **Clean Architecture** — Fully modularized into routes, controllers, models, and middleware

---

## Directory Structure

```
bookstore/
├── config/
│   └── db.js                # MongoDB connection via Mongoose
├── controllers/
│   └── bookController.js    # CRUD request handlers
├── models/
│   └── Book.js              # Mongoose schema: title, author, price (with timestamps)
├── routes/
│   └── bookRoutes.js        # REST route definitions (GET, POST, PUT, PATCH, DELETE)
├── middleware/
│   └── errorHandler.js      # Global error handler (CastError, Validation, Duplicate Key)
├── .env                     # Local environment config (git-ignored)
├── .gitignore
├── app.js                   # Express app setup and middleware registration
├── server.js                # Entry point — connects DB and starts HTTP listener
└── package.json
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

---

## Installation and Setup

**1. Clone the repository**

```bash
git clone <repository-url>
cd bookstore
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the project root:

```bash
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/bookstore
```

| Variable | Description | Default |
|---|---|---|
| `PORT` | Port the server listens on | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/bookstore` |

**4. Start the server**

Development mode (with hot-reloading):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The API will be available at `http://localhost:3000`.

Interactive API documentation is available at `http://localhost:3000/api-docs`.

---

## API Reference

All endpoints are prefixed with `/api/books`.

### Book Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | String | Yes | Title of the book |
| `author` | String | Yes | Author name |
| `price` | Number | Yes | Price of the book |
| `createdAt` | Date | Auto | Timestamp (added by Mongoose) |
| `updatedAt` | Date | Auto | Timestamp (added by Mongoose) |

---

### Create a Book

```
POST /api/books
```

**Request Body:**
```json
{
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "price": 19.99
}
```

**Success Response** `201 Created`:
```json
{
  "success": true,
  "data": {
    "_id": "6a3109c788b0317a7ebb337d",
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "price": 19.99,
    "createdAt": "2026-06-16T08:30:47.012Z",
    "updatedAt": "2026-06-16T08:30:47.012Z",
    "__v": 0
  }
}
```

**Validation Error** `400 Bad Request`:
```json
{
  "success": false,
  "error": "Please add a price"
}
```

---

### Get All Books

```
GET /api/books
```

**Success Response** `200 OK`:
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "6a3109c788b0317a7ebb337d",
      "title": "Things Fall Apart",
      "author": "Chinua Achebe",
      "price": 19.99,
      "createdAt": "2026-06-16T08:30:47.012Z",
      "updatedAt": "2026-06-16T08:30:47.012Z",
      "__v": 0
    }
  ]
}
```

---

### Get a Single Book

```
GET /api/books/:id
```

**Success Response** `200 OK`:
```json
{
  "success": true,
  "data": {
    "_id": "6a3109c788b0317a7ebb337d",
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "price": 19.99,
    "createdAt": "2026-06-16T08:30:47.012Z",
    "updatedAt": "2026-06-16T08:30:47.012Z",
    "__v": 0
  }
}
```

**Not Found** `404 Not Found`:
```json
{
  "success": false,
  "error": "Book not found"
}
```

---

### Update a Book

Supports both `PUT` (full update) and `PATCH` (partial update).

```
PUT  /api/books/:id
PATCH /api/books/:id
```

**Request Body:**
```json
{
  "price": 24.99
}
```

**Success Response** `200 OK`:
```json
{
  "success": true,
  "data": {
    "_id": "6a3109c788b0317a7ebb337d",
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "price": 24.99,
    "createdAt": "2026-06-16T08:30:47.012Z",
    "updatedAt": "2026-06-16T08:30:48.115Z",
    "__v": 0
  }
}
```

---

### Delete a Book

```
DELETE /api/books/:id
```

**Success Response** `200 OK`:
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {}
}
```

---

## Error Handling

The API uses a centralized error handler (`middleware/errorHandler.js`) that normalizes all errors into a consistent JSON format.

| Error Type | HTTP Status | Trigger |
|---|---|---|
| Mongoose CastError (invalid ID) | `404` | Malformed MongoDB ObjectID |
| Mongoose ValidationError | `400` | Missing or invalid required fields |
| Duplicate Key (code 11000) | `400` | Duplicate field value |
| General Server Error | `500` | Unhandled runtime exceptions |

All error responses follow this shape:
```json
{
  "success": false,
  "error": "Error description"
}
```

---

## License

ISC
