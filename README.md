# Banking Management System

A modern Java Full Stack banking application with a Spring Boot backend and a React frontend.

## Features
- JWT Authentication with Spring Security and BCrypt
- Registration and login flows
- User dashboard for account, deposit, withdraw, transfer, and transaction history
- Admin API endpoints for user/account/transaction management
- MySQL persistence and RESTful APIs

## Project Structure
- backend: Spring Boot 3 + Java 21 + Maven + MySQL
- frontend: React + Bootstrap
- database: SQL schema and seed data under database/

## Backend Setup
1. Install Java 21 and MySQL.
2. Create a MySQL database named `banking_management`.
3. Set environment variables if needed:
   - `DB_URL=jdbc:mysql://localhost:3306/banking_management?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC`
   - `DB_USERNAME=root`
   - `DB_PASSWORD=root`
   - `JWT_SECRET=banking-management-secret-key`
4. Run:
   - `cd backend`
   - `mvn spring-boot:run`

## Frontend Setup
1. Install dependencies:
   - `cd frontend`
   - `npm install`
2. Start the app:
   - `npm start`
3. Open the app at:
   - `http://localhost:3001/login`
  
   - localhost:http://localhost:3001/login


## GitHub Push Commands
```bash
git init
git add .
git commit -m "Initial banking management system scaffold"
git branch -M main
git remote add origin https://github.com/<your-username>/banking-management-system.git
git push -u origin main
```

## API Overview
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/account/me`
- POST `/api/account/deposit`
- POST `/api/account/withdraw`
- POST `/api/account/transfer`
- GET `/api/account/transactions`
- GET `/api/admin/users`
- GET `/api/admin/accounts`
- GET `/api/admin/transactions`

## Notes
- The application is intended as a portfolio-ready full stack banking system.
- The current implementation focuses on architecture, authentication, and core banking flows.
