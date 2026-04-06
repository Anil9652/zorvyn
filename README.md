# Zorvyn Finance Dashboard

A full-stack Finance Dashboard application built with Spring Boot 3 and React.js with Vite.

## Project Structure

```
zorvyn-Company/
├── finance-backend/          # Spring Boot 3 REST API backend
│   ├── src/
│   │   ├── main/java/com/zorvyn/finance/
│   │   │   ├── controller/          # REST controllers
│   │   │   ├── service/             # Business logic services
│   │   │   ├── entity/              # JPA entities
│   │   │   ├── repository/          # Spring Data JPA repositories
│   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   ├── security/            # JWT and security config
│   │   │   ├── config/              # Application configuration
│   │   │   ├── exception/           # Exception handling
│   │   │   ├── enums/               # Enum definitions
│   │   │   └── util/                # Utility classes
│   │   └── resources/
│   │       └── application.properties
│   └── pom.xml
│
└── finance-frontend/         # React + Vite frontend
    ├── src/
    │   ├── pages/                   # Page components
    │   ├── components/              # Reusable components
    │   ├── api/                     # API client setup
    │   ├── store/                   # Zustand stores
    │   ├── types/                   # TypeScript type definitions
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── public/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── tsconfig.json
```

## Backend Setup

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

### Installation

1. Navigate to the backend directory:
```bash
cd finance-backend
```

2. Configure MySQL database in `application.properties`:
- Create a database named `finance_db`
- Update `spring.datasource.username` and `spring.datasource.password`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/finance_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root
```

3. Build and run:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will run on `http://localhost:8080`

### Default Admin User
- Email: `admin@zorvyn.com`
- Password: `admin123`

## Frontend Setup

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd finance-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Features

### Backend Features
- **Authentication**: JWT-based authentication with Spring Security
- **Authorization**: Role-based access control (VIEWER, ANALYST, ADMIN)
- **Financial Records**: Create, read, update, delete financial records
- **Dashboard**: Summary statistics and analytics
- **User Management**: CRUD operations for users (Admin only)
- **Data Persistence**: MySQL database with JPA/Hibernate
- **API Documentation**: RESTful API endpoints
- **Exception Handling**: Comprehensive error handling with custom exceptions
- **Data Validation**: Bean Validation with comprehensive validation rules

### Frontend Features
- **Authentication**: Login page with JWT token storage
- **Dashboard**: Summary cards, charts, and recent activity
- **Records Management**: Paginated table with filtering and CRUD operations
- **User Management**: User list and management (Admin only)
- **Profile**: User profile page
- **Responsive Design**: Mobile-friendly layout with Tailwind CSS
- **State Management**: Zustand for global state management
- **Toast Notifications**: User feedback for all actions
- **Charts**: Recharts for data visualization

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/me` - Get current logged-in user
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user (Admin only)
- `DELETE /api/users/{id}` - Delete user (Admin only)

### Financial Records
- `GET /api/records` - Get all records with filters and pagination
- `GET /api/records/{id}` - Get record by ID
- `POST /api/records` - Create new record
- `PUT /api/records/{id}` - Update record
- `DELETE /api/records/{id}` - Delete record (Admin only)

### Dashboard
- `GET /api/dashboard/summary` - Get dashboard summary (Analyst and Admin)

## Technologies Used

### Backend
- Spring Boot 3.2.0
- Java 17
- Spring Security with JWT (JJWT 0.11.5)
- Spring Data JPA (Hibernate)
- MySQL Database
- Lombok
- Bean Validation

### Frontend
- React 18
- TypeScript
- React Router v6
- Vite
- Tailwind CSS
- Zustand (State Management)
- Axios (HTTP Client)
- Recharts (Data Visualization)
- react-hot-toast (Notifications)
- Lucide React (Icons)

## Configuration

### CORS Configuration
CORS is enabled for:
- `http://localhost:5173` (Frontend dev server)
- `http://localhost:3000` (Alternate port)

### JWT Configuration
- Secret Key: Configured in `application.properties`
- Expiration: 24 hours (86400000 ms)

## Building for Production

### Backend
```bash
cd finance-backend
mvn clean package -DskipTests
```

### Frontend
```bash
cd finance-frontend
npm run build
```

## Testing

### Run Backend Tests
```bash
cd finance-backend
mvn test
```

### Run Frontend Tests
```bash
cd finance-frontend
npm run test
```

## Troubleshooting

### Backend Issues
1. **Database connection**: Ensure MySQL is running and database exists
2. **Port in use**: Change `server.port` in application.properties
3. **JWT errors**: Verify JWT secret is configured properly

### Frontend Issues
1. **API connection**: Verify backend is running on port 8080
2. **CORS errors**: Check CORS configuration in SecurityConfig
3. **Node modules**: Delete node_modules and run `npm install` again

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please contact the development team.
