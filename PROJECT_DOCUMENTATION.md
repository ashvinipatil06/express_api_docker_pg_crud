# Project Documentation

## Project Purpose

This project is a simple user management API that demonstrates how to build a CRUD application using:

- Node.js
- Express
- PostgreSQL
- Docker
- Input validation with Joi
- Centralized error handling

The goal is to provide a maintainable API with clearly separated layers and a straightforward database integration.

## What We Tried to Achieve

1. **RESTful user APIs**
   - Create a user
   - Fetch all users
   - Fetch a user by ID
   - Update a user
   - Delete a user

2. **Clean architecture**
   - Routing in `src/routes`
   - Controllers in `src/controllers`
   - Data access in `src/models`
   - Database config in `src/config`
   - Validation middleware in `src/middleware`

3. **Robust input validation**
   - Validate `name` and `email` for create and update operations
   - Return meaningful 400 responses when input is invalid

4. **Error handling**
   - Centralized error middleware to standardize responses on unexpected failures

5. **Database persistence**
   - Persist user data in PostgreSQL
   - Use connection pooling via `pg`
   - Create the users table automatically if not already present

## Project Structure

- `src/index.js` - Application entry point
- `src/config/db.js` - PostgreSQL connection configuration
- `src/routes/userRoutes.js` - User API routes
- `src/controllers/userController.js` - Request handlers and response formatting
- `src/models/userModel.js` - Database operations and service logic
- `src/middleware/inputValidator.js` - Request validation middleware
- `src/middleware/errorHandler.js` - Centralized error handling
- `src/data/createUserTable.js` - Initialization script for the users table

## API Endpoints

- `POST /api/user` - Create a new user
- `GET /api/user` - Get all users
- `GET /api/user/:id` - Get a user by ID
- `PUT /api/user/:id` - Update a user
- `DELETE /api/user/:id` - Delete a user

## Expected Request Body for Create/Update

```json
{
  "name": "john",
  "email": "jessi@test.com"
}
```

## Environment Configuration

The app loads configuration from environment variables using `dotenv`. Key variables:

- `PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root with your database settings.
3. Start the app:
   ```bash
   npm run dev
   ```

## Notes

- The project uses ES modules (`type: module` in `package.json`).
- The route validation uses Joi, which ensures requests are well-formed before reaching database logic.
- If an update request passes wrong data, the model still depends on controller argument mapping, so input should be forwarded properly.

## Next Improvements

- Add Docker Compose configuration for PostgreSQL and the API server
- Add tests for routes and controllers
- Add authentication and authorization
- Add more robust logging and request tracing
- Add schema migration support

## References

- https://www.youtube.com/watch?v=TYB-Lz8YGFk
