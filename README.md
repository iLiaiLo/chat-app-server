# Chat App

## Description

Chat App is a real-time messaging application that provides user authentication, profile management, message exchange, and user discovery. It uses Express and PostgreSQL for the REST API and PostgreSQL-backed data, Socket.IO for real-time communication, and Zod for request validation.

## How to Run

### Requirements

- Node.js 18 or later
- npm
- PostgreSQL

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and configure the variables listed below.
3. Create or provide a PostgreSQL database that can be reached by `CONNECTION_STRING`. The application creates its schema and tables when it starts.
4. Create /public folder in the project root to store images
5. Start the development server:

   ```bash
   npm run dev
   ```

By default, the server port is read from `PORT`.

## Environment Variables

```env
PORT=PORT_NUMBER
CONNECTION_STRING=postgresql://<db-username>:<db-password>@localhost:5432/<database-name>
JWT_SECRET_KEY=replace-with-a-long-random-secret
NODE_ENV=development
IMG_DEST=http://localhost:<PORT>/public/
```

| Variable            | Purpose                                                 |
| ------------------- | ------------------------------------------------------- |
| `PORT`              | Port on which the HTTP server listens                   |
| `CONNECTION_STRING` | PostgreSQL connection string                            |
| `JWT_SECRET_KEY`    | Secret used to sign and verify authentication tokens    |
| `NODE_ENV`          | Environment mode, such as `development` or `production` |
| `IMG_DEST`          | Destination directory for uploaded profile images       |

## Packages

| Package                 | Purpose                                              |
| ----------------------- | ---------------------------------------------------- |
| `express`               | HTTP server and REST API framework                   |
| `pg`                    | PostgreSQL database client                           |
| `socket.io`             | Real-time bidirectional communication                |
| `jsonwebtoken`          | JWT generation and verification                      |
| `bcrypt`                | Password hashing                                     |
| `cookie-parser`         | Reading authentication cookies                       |
| `http-compression`      | Compressing HTTP responses                           |
| `multer`                | Handling profile image uploads                       |
| `zod`                   | Request and data validation                          |
| `uuid`                  | Generating unique identifiers                        |
| `node-cache`            | In-memory application caching                        |
| `rate-limiter-flexible` | Applying request rate limits                         |
| `dotenv`                | Loading environment variables from `.env`            |
| `nodemon`               | Restarting the development server after file changes |

## API Design

[api_design.html](docs/architecture/api-design/api_design.html)

## Database Design

[database_design.html](docs/architecture/database-design/database_design.html)

## System Design

[system_design.html](docs/architecture/system-design/system_design.html)
