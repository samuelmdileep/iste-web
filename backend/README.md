# Content for backend/README.md

# Project Title

A brief description of your project.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Environment Variables

Create a `.env` file in the root of the project and add the following:

```
MONGODB_URI=mongodb://localhost:27017/yourdbname
JWT_SECRET=your_jwt_secret
PORT=5000
```

## Usage

To start the server, run:

```
npm start
```

The server will run on the specified port (default is 5000).

## API Endpoints

- **Authentication**
  - `POST /api/auth/login` - Login user
  - `POST /api/auth/register` - Register user

- **User Management**
  - `GET /api/users` - Get all users
  - `GET /api/users/:id` - Get user by ID

- **Events**
  - `GET /api/events` - Get all events
  - `POST /api/events` - Create a new event

## Dependencies

- bcryptjs: ^3.0.2
- cors: ^2.8.5
- dotenv: ^8.6.0
- express: ^4.21.2
- jsonwebtoken: ^8.5.1
- mongodb: ^6.17.0
- mongoose: ^5.13.23

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
