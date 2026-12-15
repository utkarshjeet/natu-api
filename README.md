# Natu API

A RESTful tours and user management API built with Node.js, Express, and MongoDB.

## Features

- User signup, login, password reset, and password updates
- JWT authentication with HTTP-only cookies
- Role-based access control for administrators and lead guides
- Tour CRUD operations
- Tour filtering, sorting, field selection, pagination, statistics, and monthly plans
- Global error handling and API rate limiting
- Static public assets
- Development seed data for tours

## Tech Stack

- Node.js
- Express 5
- MongoDB and Mongoose
- JSON Web Tokens
- bcryptjs
- Nodemailer
- Morgan
- dotenv

## Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database

## Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/natures

JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=90d
JWT_COOKIE_EXPIRES_IN=90

EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@example.com
EMAIL_PASSWORD=your-email-password
```

Start the development server:

```bash
npm start
```

The API is available at `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the server with Nodemon |
| `npm run debug` | Start the server with ndb |
| `npm run import-data` | Import development tour data into MongoDB |
| `npm run delete-data` | Delete all tours from MongoDB |
| `npm test` | Run tests (currently not configured) |

## API Routes

Base API URL:

```text
/api/v1
```

### Users

| Method | Route | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/users/signup` | Public | Create a user account |
| `POST` | `/users/login` | Public | Log in and receive a JWT |
| `POST` | `/users/forgot-password` | Public | Send a password reset token |
| `PATCH` | `/users/reset-password/:token` | Public | Reset a forgotten password |
| `PATCH` | `/users/update-password` | Authenticated | Update the current password |
| `PATCH` | `/users/updateme` | Authenticated | Update the current user's profile |
| `DELETE` | `/users/deleteme` | Authenticated | Deactivate the current user |
| `GET` | `/users` | Admin | Get all users |
| `POST` | `/users` | Admin | Create a user |
| `GET` | `/users/:id` | Admin | Get a user |
| `PATCH` | `/users/:id` | Admin | Update a user |
| `DELETE` | `/users/:id` | Admin | Delete a user |

### Tours

| Method | Route | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/tours` | Authenticated | Get all tours |
| `POST` | `/tours` | Admin or lead guide | Create a tour |
| `GET` | `/tours/:id` | Authenticated | Get a tour |
| `PATCH` | `/tours/:id` | Admin or lead guide | Update a tour |
| `DELETE` | `/tours/:id` | Admin or lead guide | Delete a tour |
| `GET` | `/tours/top-5-cheap` | Public | Get the five cheapest top-rated tours |
| `GET` | `/tours/tour-stats` | Public | Get tour aggregate statistics |
| `GET` | `/tours/monthly-plan/:year` | Public | Get a monthly tour plan |

## Authentication

Send the JWT as a bearer token:

```text
Authorization: Bearer <token>
```

Authentication is also supported through the HTTP-only `jwt` cookie.

## Seed Data

Import the included development tours:

```bash
npm run import-data
```

Remove all tours:

```bash
npm run delete-data
```

## Rate Limiting

API requests are limited to 50 requests per hour per IP address for routes under `/api`.

