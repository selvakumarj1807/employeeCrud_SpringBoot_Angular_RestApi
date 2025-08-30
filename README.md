
# Employee Management System

A simple **Employee Management Application** built with **Spring Boot + MySQL** (Backend) and **Angular** (Frontend).  
It supports basic CRUD operations for employees.

---

## 🚀 Features
- Create a single employee
- Create multiple employees
- Get all employees
- Get employee by ID
- Update employee details
- Delete employee by ID

---

## 🛠️ Tech Stack
- **Backend**: Spring Boot, Maven, MySQL  
- **Frontend**: Angular, TypeScript  
- **Database**: MySQL  

---

## 📌 API Endpoints

### 1. Create Single Employee
**POST** `http://localhost:8081/api/v1/employees`
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "emailId": "alice.johnson@test.com"
}
```

### 2. Get All Employees

**GET** `http://localhost:8081/api/v1/employees`

### 3. Get Employee by ID

**GET** `http://localhost:8081/api/v1/employees/{id}`

### 4. Create Multiple Employees

**POST** `http://localhost:8081/api/v1/allemployees`

```json
[
  {
    "firstName": "James",
    "lastName": "Adam",
    "emailId": "jamesadam@test.com"
  },
  {
    "firstName": "John",
    "lastName": "Adam",
    "emailId": "johnadam@test.com"
  }
]
```

### 5. Update Employee by ID

**PUT** `http://localhost:8081/api/v1/employees/{id}`

```json
{
  "firstName": "Alice",
  "lastName": "Williams",
  "emailId": "alice.williams@test.com"
}
```

### 6. Delete Employee by ID

**DELETE** `http://localhost:8081/api/v1/employees/{id}`

---


### 2. Backend Setup (Spring Boot)

1. Go to the backend folder:

   ```bash
   cd ctc-assessment1
   ```
2. Configure **MySQL credentials** in `ctc-assessment1/src/main/resources/application.properties`:

   ```
   # ---------------------------
    # MySQL Database Connection
    # ---------------------------
    spring.datasource.url=jdbc:mysql://localhost:3306/employee_db?useSSL=false&serverTimezone=UTC
    spring.datasource.username=root
    spring.datasource.password=
    spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

    # ---------------------------
    # Hibernate / JPA
    # ---------------------------
    spring.jpa.hibernate.ddl-auto=update
    spring.jpa.show-sql=true
    spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

    # ---------------------------
    # Server Config
    # ---------------------------
    server.port=8081

   ```
3. Run the backend:

   ```bash
   ./mvnw.cmd clean install
   ./mvnw.cmd spring-boot:run
   ```

Backend runs on 👉 **[http://localhost:8081](http://localhost:8081)**

---

### 3. Frontend Setup (Angular)

1. Go to the frontend folder:

   ```bash
   cd ctcassessment1web
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start Angular:

   ```bash
   npx ng serve
   ```

Frontend runs on 👉 **[http://localhost:4200](http://localhost:4200)**

---

## 📂 Project Structure

```
employee-management/
│── ctc-assessment1/         # Spring Boot + MySQL backend
│── ctcassessment1web/        # Angular frontend
│── README.md
```

---

## ▶️ Running Both (Backend + Frontend)

1. Start backend:

   ```bash
   ./mvnw.cmd spring-boot:run
   ```
2. Start frontend:

   ```bash
   npx ng serve
   ```

Access the app 👉 **[http://localhost:4200](http://localhost:4200)**

---


