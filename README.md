# Blogify

Blogify is a full-stack blogging platform built to satisfy the requirements of the Backend Developer Internship assignment.

The project includes secure authentication, role-based access control, CRUD operations on blogs, a React frontend for interacting with the APIs, and MongoDB for data storage.

## Features

### Backend

* User Registration & Login
* JWT Authentication
* Password Hashing
* Role-Based Access Control (User/Admin)
* CRUD APIs for Blogs
* Input Validation & Error Handling
* API Versioning (`/api/v1`)
* MongoDB Integration

### Frontend

* User Registration & Login
* Protected Dashboard
* Create, View, Update and Delete Blogs
* Display API Success/Error Messages

## Tech Stack

* React.js
* Node.js
* Express.js
* MongoDB
* JWT
* Bootstrap 5
* Docker

## Run the Project

```bash
docker-compose up --build
```

Frontend:

```text
http://localhost:3000
```

Backend:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

* POST `/api/v1/user/signup`
* POST `/api/v1/user/signin`

### Blogs

* GET `/api/v1/blogs`
* GET `/api/v1/blogs/:id`
* POST `/api/v1/blogs`
* PUT `/api/v1/blogs/:id`
* DELETE `/api/v1/blogs/:id`
* POST `/api/v1/blogs/comment/:blogId`

## API Documentation

Postman Collection / Swagger documentation included in the repository.

## Scalability Note

The application can be scaled by:

* Adding Redis caching for frequently accessed data.
* Splitting authentication and blog management into separate microservices.
* Using Nginx load balancing to distribute traffic across multiple backend instances.
