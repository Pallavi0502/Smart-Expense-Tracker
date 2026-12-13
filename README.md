# Smart Expense Tracker

A Java Full Stack application designed to manage income and expenses, track transactions, and monitor financial balance through an interactive dashboard.

## Technologies Used

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- MySQL
- REST APIs

**Frontend**
- React.js
- JavaScript
- Axios
- HTML
- CSS

## Features

- Add income and expense transactions.
- View all transactions.
- Update existing transactions.
- Delete transactions.
- Dashboard displaying total income, total expenses, balance, and transaction count.
- Search transactions by category and description.
- Filter transactions by type and category.
- Filter transactions using a date range.
- Clear all applied filters.
- Form validation.
- Responsive dashboard design.

## Project Structure

```text
Smart-Expense-Tracker/
├── Backend/
│   └── SmartExpenseTracker/
│       ├── src/
│       └── pom.xml
├── Frontend/
│   ├── public/
│   ├── src/
│   └── package.json
└── .gitignore
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Run the Backend

- Open the `Backend/SmartExpenseTracker` project in Spring Tool Suite.
- Configure your MySQL database connection in `application.properties`.
- Run the Spring Boot application.

Backend API:

```text
http://localhost:8080/api/expenses
```

### 3. Run the Frontend

Open a terminal inside the `Frontend` directory.

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm start
```

The frontend will run at:

```text
http://localhost:3000
```

## Learning Outcomes

- Developed a full-stack application using Java and React.
- Practiced REST API development and integration.
- Learned frontend-backend communication using Axios.
- Worked with MySQL database integration using Spring Data JPA.
- Implemented CRUD operations, search, and filtering.

## Author

Developed as a Java Full Stack learning project.