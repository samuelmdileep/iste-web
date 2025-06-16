# iste-mace-website
ISTE MACE website built with MERN stack. Features club info, events, membership, and contact pages. Secure login for members and admin user management. Dockerized for easy deployment. Tech: React, Tailwind CSS, Express, MongoDB, JWT, Docker


# Setup
1. Clone the repo `git clone https://github.com/Dhanay-J/iste-mace-website.git`

2. Setup ENV files
    * Front End (frontend/.env)
    ```
    API_URL=http://localhost:5000/api
    ```
    * Back End (backend/.env)
    ```
    MONGODB_URI=mongodb://localhost:27017/yourdbname
    JWT_SECRET=your_jwt_secret
    PORT=5000
    ```

3. Install dependencies and Run servers
    * Front End
        ```
        cd frontend
        npm i
        npm run dev
        ```
    * Back End
        ```
        cd backend
        npm i
        npm start
        ```

# General Guidelines

1. **AI-Generated Code**: Be aware that AI-generated code may contain errors or may not align with our project architecture. Always test code thoroughly before committing.

2. **File Management**: You can modify or completely rewrite the content of files assigned to you if needed to ensure proper integration with the project.

3. **Research**: Use internet resources to understand web development concepts and apply them appropriately to our project.

4. **Collaboration**: Don't hesitate to ask questions or discuss solutions in the group chat if you encounter problems.

5. **Timeline**: We need to complete this project before the end of July. So plan your work accordingly.

6. **MongoDB Setup**: Use MongoDB Atlas with your personal account for development. Configure your database to allow connections from all IPs (0.0.0.0/0) for ease of development.

7. **Commits**: Make regular, small commits with descriptive messages to track your progress.

8. **Documentation**: Update documentation as you develop to help other team members understand your code.

9. **Branching Strategy**: 
    * For a specific module, create a new branch starting with `dev_` (e.g., `dev_login`, `dev_events`)
    * Do NOT push directly to the main branch
    * Only release/stable versions are to be merged into the main branch

10. **Code Review**: All pull requests require review before merging to ensure code quality.
