# Architecture Overview

This project is a RESTful CRUD API built with Node.js, Express, PostgreSQL, and Docker. It provides a user management service with endpoints to create, read, update, and delete user records.

## System Context

```mermaid
flowchart LR
  Client[Client Application or API Client]
  API[Express API Server]
  Validation[Input Validation]
  Controllers[Controller Layer]
  Services[Service/Model Layer]
  DB[PostgreSQL Database]

  Client -->|HTTP JSON Requests| API
  API -->|Route dispatch| Controllers
  Controllers -->|Validation middleware| Validation
  Controllers -->|Call service functions| Services
  Services -->|SQL queries| DB
```

## Component Diagram

```mermaid
classDiagram
    class ExpressServer {
        +start()
        +use(express.json())
        +use(cors())
    }
    class UserRoutes {
        +POST /api/user
        +GET /api/user
        +GET /api/user/:id
        +PUT /api/user/:id
        +DELETE /api/user/:id
    }
    class UserController {
        +createUser()
        +getAllUsers()
        +getUserById()
        +updateUser()
        +deleteUser()
    }
    class UserModel {
        +createUserService(name, email)
        +getAllUsersService()
        +getUserByIdService(id)
        +updateUserService(id, name, email)
        +deleteUserService(id)
    }
    class DbConfig {
        +Pool
        +query()
    }
    class InputValidator {
        +validateUser(req, res, next)
    }
    class ErrorHandler {
        +errorHandling(err, req, res, next)
    }

    ExpressServer --> UserRoutes
    UserRoutes --> UserController
    UserController --> InputValidator
    UserController --> UserModel
    UserModel --> DbConfig
    ExpressServer --> ErrorHandler
```

## Sequence Diagram: Update User Request

```mermaid
sequenceDiagram
    participant Client
    participant Express as Express Server
    participant Router as User Routes
    participant Controller as User Controller
    participant Validator as Input Validator
    participant Model as User Model
    participant Postgres as PostgreSQL

    Client->>Express: PUT /api/user/3
    Express->>Router: Route request
    Router->>Validator: validateUser(req.body)
    Validator-->>Router: validation result
    Router->>Controller: updateUser(req, res)
    Controller->>Model: updateUserService(id, name, email)
    Model->>Postgres: UPDATE users SET ...
    Postgres-->>Model: updated row
    Model-->>Controller: updated user
    Controller-->>Express: response payload
    Express-->>Client: 200 OK
```

## Data Storage

- `PostgreSQL` stores the `users` table
- The service uses `pg` connection pooling through `src/config/db.js`

## Deployment

This repository is designed to run locally or inside Docker. The API server exposes a JSON REST interface and relies on environment variables for database connectivity.
