# Express Learning Project

A basic Express.js application with MongoDB integration, designed for learning purposes.

## Project Overview

This project demonstrates:
- Setting up an Express.js server
- Connecting to MongoDB using Mongoose
- Creating and managing User data
- Basic CRUD operations
- Environment variable configuration

## Project Structure

```
express/
├── .env            # Environment variables (keep secret)
├── env.example     # Example environment variables
├── index.js        # Main application file with routes
├── db.js           # Database connection logic
├── userSchma.js    # User schema definition
├── package.json    # Project dependencies and scripts
└── node_modules/   # Installed dependencies
```

## Dependencies

- **express** - Web framework for Node.js
- **mongoose** - MongoDB object modeling for Node.js
- **dotenv** - Load environment variables from .env file
- **nodemon** - Automatically restart server on file changes

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `env.example` to `.env`
   - Replace `YOUR_DB_LINK_HERE` with your MongoDB connection string
   - Example: `DB_LINK=mongodb://localhost:27017/express-learning`

3. **Run the application:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

| Method | Endpoint      | Description                     |
|--------|---------------|---------------------------------|
| GET    | `/`           | Returns "hello world" HTML      |
| GET    | `/user/:id`   | Returns JSON with user ID       |

## Database Schema

**User Model:**
- `name` (String, required)
- `username` (String, required)
- `email` (String, required, unique)
- `password` (String, required)
- `createdAt` (auto-generated)
- `updatedAt` (auto-generated)

## Environment Variables

Create a `.env` file in the root directory:

```
DB_LINK=your_mongodb_connection_string
```

## Learning Notes

This project is a starting point for learning:
- Express.js routing and middleware
- MongoDB database operations
- Mongoose schema design
- Environment configuration
- Basic REST API development
