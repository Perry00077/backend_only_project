# Task Manager Full-Stack Application

A professional and beginner-friendly full-stack Task Manager app with:

- **Frontend:** React + Vite + TailwindCSS
- **Backend:** Node.js + Express + MySQL
- **Auth:** JWT authentication + role-based authorization
- **Architecture:** MVC on backend
- **DevOps:** Docker, Docker Compose, Jenkins, SonarQube, Kubernetes manifests

## Project Structure

```text
task-manager-fullstack/
  backend/
    database/
      schema.sql
    src/
      config/
        db.js
      controllers/
        authController.js
        taskController.js
        adminController.js
      middleware/
        authMiddleware.js
        roleMiddleware.js
        errorMiddleware.js
      models/
        userModel.js
        taskModel.js
      routes/
        authRoutes.js
        taskRoutes.js
        adminRoutes.js
      utils/
        generateToken.js
      app.js
    Dockerfile
    package.json
    .env.example
    server.js
  frontend/
    src/
      api/
        api.js
      components/
        AdminRoute.jsx
        Navbar.jsx
        ProtectedRoute.jsx
        TaskForm.jsx
        TaskList.jsx
      context/
        AuthContext.jsx
      pages/
        AdminDashboard.jsx
        Dashboard.jsx
        Login.jsx
        Register.jsx
      App.jsx
      index.css
      main.jsx
    Dockerfile
    index.html
    package.json
    postcss.config.js
    tailwind.config.js
    vite.config.js
    .env.example
  k8s/
    mysql-deployment.yaml
    backend-deployment.yaml
    frontend-deployment.yaml
  docker-compose.yml
  Jenkinsfile
  .gitignore
  README.md
```

## Database Schema

```sql
users(id, name, email, password, role)
tasks(id, title, description, status, user_id)
```

## API Routes

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Tasks (Protected)
- `GET /api/tasks` - List logged-in user tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update own task
- `DELETE /api/tasks/:id` - Delete own task

### Admin (Protected + Admin role)
- `GET /api/admin/dashboard` - Admin stats and recent activity

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
DB_HOST=mysql
DB_USER=taskuser
DB_PASSWORD=taskpassword
DB_NAME=task_manager
JWT_SECRET=supersecretjwtkey
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

## Local Development (Without Docker)

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### 3) MySQL
- Create database `task_manager`
- Run `backend/database/schema.sql`

## Docker Setup

```bash
docker compose up --build
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Jenkins + SonarQube

1. Configure Jenkins with:
   - Docker installed on Jenkins node
   - SonarQube server named `SonarQubeServer`
   - `sonar-scanner` installed
2. Add `SONAR_AUTH_TOKEN` as Jenkins credential/env variable.
3. Run pipeline from included `Jenkinsfile`.

## Kubernetes Deployment

1. Build and push images:
   - `your-dockerhub/task-manager-backend:latest`
   - `your-dockerhub/task-manager-frontend:latest`
2. Update image names in:
   - `k8s/backend-deployment.yaml`
   - `k8s/frontend-deployment.yaml`
3. Apply manifests:
```bash
kubectl apply -f k8s/mysql-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
```

## Default Admin User

Seeded by SQL script:

- Email: `admin@taskmanager.com`
- Password: `admin123`

> Password hash is pre-generated in `schema.sql`.
