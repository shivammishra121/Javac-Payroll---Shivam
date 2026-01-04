# JAVAC Payroll Management System

A comprehensive Full-Stack Payroll and Tutor Management System designed for efficiency and ease of use. This application streamlines the process of managing tutors, processing payments, and generating professional payslips.

## 🚀 Key Features

- **Tutor Management**: Complete CRUD operations for tutor profiles and details.
- **Payroll Processing**: Automated calculation and management of tutor payments.
- **Professional Payslips**: Generate and export high-quality PDF payslips/receipts.
- **Interactive Dashboard**: Real-time statistics and visualizations of payroll data.
- **Secure Authentication**: JWT-based secure login system for administrators.
- **Responsive Design**: Modern UI/UX built with React and Tailwind CSS.

## 🛠️ Technology Stack

### Frontend
- **Framework**: [React.js](https://reactjs.org/) (Vite)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Alerts**: [SweetAlert2](https://sweetalert2.github.io/)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Backend
- **Framework**: [Spring Boot](https://spring.io/projects/spring-boot) (Java 8+)
- **Security**: [Spring Security](https://spring.io/projects/spring-security) with JWT
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Spring Data JPA / Hibernate](https://spring.io/projects/spring-data-jpa)
- **PDF Generation**: OpenHTMLtoPDF & Jsoup

## ⚙️ Project Structure

```text
Javac Payroll - Shivam/
├── payroll-client/      # React Frontend (Vite)
├── payroll-server/      # Spring Boot Backend (Maven)
└── README.md            # Project Documentation
```

## 🛠️ Setup and Installation

### Prerequisites
- **Node.js** (v16+)
- **Java Development Kit (JDK)** 8 or higher
- **Maven**
- **Postgres Database** (URL already configured in `application.properties`)

### 1. Backend Setup (`payroll-server`)
1. Open a terminal and navigate to the server directory:
   ```bash
   cd payroll-server
   ```
2. Build the project using Maven:
   ```bash
   mvn clean install
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   *The backend will start on `http://localhost:8081`.*

### 2. Frontend Setup (`payroll-client`)
1. Open a new terminal and navigate to the client directory:
   ```bash
   cd payroll-client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will be available at the URL provided by Vite (usually `http://localhost:5173`).*

## 🔐 Credentials

Use the following default credentials to log in:

- **Admin Email**: `admin@javac.com`
- **Password**: `admin123`

## 📄 License
This project is private and intended for internal use.
