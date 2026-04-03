# Finance Dashboard

A clean and minimal finance dashboard built using React.  
The goal of this project is to present financial data in a simple, clear, and interactive way.

---

## Overview

This dashboard allows users to:

- View overall financial summary (balance, income, expenses)
- Explore and filter transactions
- Understand spending patterns visually
- Experience role-based UI behavior (Viewer/Admin)

The focus is on frontend development, UI design, and state management.

---

## Features

### Dashboard Summary
- Displays total balance, income, and expenses
- Values update dynamically based on transaction data

### Charts
- Line chart for balance trend over time
- Donut chart for category-wise spending

### Transactions
- List of transactions with date, category, amount, and type
- Search by category
- Filter by income/expense
- Admin can add new transactions

### Role-Based UI
- Viewer → read-only access  
- Admin → can add transactions  
- Role switching via dropdown

### Insights
- Shows highest spending category
- Displays total expenses
- Provides simple spending suggestions

### Theme Support
- Dark and light mode toggle
- Theme preference stored in localStorage

---

## Tech Stack

- React (Vite)
- Tailwind CSS
- Recharts
- Context API

---

## State Management

Context API is used to manage:

- Transactions
- User role
- Theme (dark/light)

The state structure is kept simple and easy to maintain.

---

## Data Handling

- Uses mock data initially
- Allows adding transactions (admin role)
- Persists data using localStorage

---

## UI & UX Decisions

- Clean and minimal layout
- Card-based structure for readability
- Responsive design for different screen sizes
- Subtle hover effects for better interaction
- Proper handling of empty states

---

## Getting Started

git clone https://github.com/gawadesuraj/finance-dashboard.git  
cd finance-dashboard  
npm install  
npm run dev  

---

## Folder Structure

src/  
 ├── components/  
 ├── pages/  
 ├── context/  
 ├── data/  

---

## Live Demo 

Click on link for live demo : https://finance-dashboard-seven-sooty.vercel.app/

A clean and minimal finance dashboard built using React.


---

## Future Improvements

- Edit and delete transactions
- Replace prompt with proper form UI
- API integration
- Advanced filters (date range, category)
- Export data (CSV/JSON)

---

## Screenshots

### Light mode
<img width="1894" height="1079" alt="Screenshot 2026-04-03 214930" src="https://github.com/user-attachments/assets/435ea83a-8b5a-4220-9db0-31b9ab91939f" />
<img width="1883" height="822" alt="Screenshot 2026-04-03 215032" src="https://github.com/user-attachments/assets/caffd049-3698-45ce-91c9-103f59b50b29" />

### Dark Mode
<img width="1919" height="1079" alt="Screenshot 2026-04-03 214945" src="https://github.com/user-attachments/assets/da2a874a-7bdd-4d68-8834-ef6d048eec2e" />
<img width="1883" height="863" alt="Screenshot 2026-04-03 215011" src="https://github.com/user-attachments/assets/3e4069b5-4ef3-4124-baf1-128b9c3ced4a" />


---

## Author

Built by Suraj Gawade
