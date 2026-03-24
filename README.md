# SegreGo

SegreGo is a decentralized organic waste collection platform with a Spring Boot backend and a React frontend.

## Folder Structure

```text
segrego-backend/
|-- src/main/java/com/segrego/segrego
|   |-- config
|   |-- controller
|   |-- dto
|   |-- model
|   |-- repository
|   `-- service
|-- src/main/resources
|-- frontend
|   `-- src
`-- pom.xml
```

## Backend Setup

1. Create a MySQL database named `segrego_db` or let Spring create it automatically.
2. Update `src/main/resources/application.properties` if your MySQL username or password differs from `root/root`.
3. Start the backend:

```powershell
$env:JAVA_HOME='C:\Program Files\Eclipse Adoptium\jdk-21.0.10.7-hotspot'
.\mvnw.cmd spring-boot:run
```

## Frontend Setup

1. Copy `frontend/.env.example` to `frontend/.env` if you want to override the API URL.
2. Install and run the frontend:

```powershell
cd frontend
npm install
npm run dev
```

## Sample Test Data

Set `app.seed-data=true` in `src/main/resources/application.properties` before starting the backend to seed:

- `household@segrego.com / password123`
- `vendor@segrego.com / password123`
- `admin@segrego.com / password123`

## API Summary

- `POST /auth/register`
- `POST /auth/login`
- `POST /request`
- `GET /request/my`
- `GET /vendor/requests`
- `POST /vendor/accept/{id}`
- `POST /vendor/complete/{id}`
- `GET /admin/users`
- `GET /admin/requests`
