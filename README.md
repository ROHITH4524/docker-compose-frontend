# Patient Health Record Management System

A complete full-stack web application for managing patient health records, built with React + Vite frontend and Spring Boot backend.

## Features

- **User Authentication**: Simple login system with demo credentials
- **Patient Records Management**: View and add patient records
- **Prescriptions**: View prescription information (demo data)
- **Lab Reports**: View lab test results (demo data)
- **Modern UI**: Built with React, Vite, and TailwindCSS
- **RESTful API**: Spring Boot backend with MySQL database

## Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- React Router DOM
- Axios
- React Hot Toast

### Backend
- Spring Boot 3.1.0
- Spring Data JPA
- MySQL 8.0
- Maven

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v16 or higher)
- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

## Setup Instructions

### 1. Database Setup

1. Start your MySQL server
2. Open MySQL command line or MySQL Workbench
3. Run the database setup script:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(50) NOT NULL
);

-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    disease VARCHAR(100) NOT NULL,
    doctor VARCHAR(100) NOT NULL,
    date DATE NOT NULL
);

-- Insert demo user
INSERT INTO users (username, password) VALUES ('admin', 'admin123');

-- Insert demo patient records
INSERT INTO patients (name, age, gender, disease, doctor, date) VALUES
('John Doe', 35, 'Male', 'Hypertension', 'Dr. Smith', '2024-01-15'),
('Jane Smith', 28, 'Female', 'Diabetes Type 2', 'Dr. Johnson', '2024-01-14'),
('Mike Wilson', 42, 'Male', 'High Cholesterol', 'Dr. Brown', '2024-01-13');
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Update the database configuration in `src/main/resources/application.properties` if needed:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital_db
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

3. Build and run the Spring Boot application:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:5000`

### 3. Frontend Setup

1. Navigate to the project root directory
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## Usage

1. Open your browser and go to `http://localhost:3000`
2. Login with the demo credentials:
   - Username: `admin`
   - Password: `admin123`
3. Navigate through the different tabs:
   - **Patient Records**: View all patient records in a table
   - **Add New Record**: Add new patient records
   - **Prescriptions**: View prescription information (demo data)
   - **Lab Reports**: View lab test results (demo data)

## API Endpoints

### Authentication
- `POST /api/login` - User login

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients/add` - Add new patient

## Project Structure

```
project/
├── src/                          # Frontend React app
│   ├── components/               # React components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── PatientRecords.jsx
│   │   ├── AddRecord.jsx
│   │   ├── Prescriptions.jsx
│   │   └── LabReports.jsx
│   ├── services/                 # API services
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/                      # Spring Boot backend
│   ├── src/main/java/com/hospital/
│   │   ├── entity/              # JPA entities
│   │   ├── repository/          # Data repositories
│   │   ├── controller/          # REST controllers
│   │   ├── dto/                 # Data transfer objects
│   │   └── config/              # Configuration classes
│   └── pom.xml
├── database/                     # Database scripts
│   └── setup.sql
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Demo Data

The application comes with demo data:

### Users
- Username: `admin`, Password: `admin123`

### Sample Patients
- John Doe (35, Male, Hypertension, Dr. Smith)
- Jane Smith (28, Female, Diabetes Type 2, Dr. Johnson)
- Mike Wilson (42, Male, High Cholesterol, Dr. Brown)

## Features Overview

### Login Page
- Simple username/password authentication
- Form validation
- Success/error notifications

### Dashboard
- Tabbed navigation
- Responsive design
- Logout functionality

### Patient Records
- Table view of all patients
- Sortable columns
- Refresh functionality
- Responsive design

### Add New Record
- Form to add new patient records
- Input validation
- Success/error notifications
- Form reset after successful submission

### Prescriptions & Lab Reports
- Demo data display
- Card-based layout
- Status indicators
- Responsive design

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check database credentials in `application.properties`
   - Verify database `hospital_db` exists

2. **CORS Issues**
   - Backend is configured to allow requests from `http://localhost:3000`
   - If using a different port, update CORS configuration

3. **Port Conflicts**
   - Backend runs on port 5000
   - Frontend runs on port 3000
   - Change ports in configuration files if needed

## Development

### Adding New Features

1. **Frontend**: Add new components in `src/components/`
2. **Backend**: Add new entities, repositories, and controllers
3. **Database**: Update schema and run migrations

### Building for Production

1. **Frontend**:
```bash
npm run build
```

2. **Backend**:
```bash
mvn clean package
```

## License

This project is for demonstration purposes only.

## Support

For issues or questions, please check the troubleshooting section or create an issue in the repository.
