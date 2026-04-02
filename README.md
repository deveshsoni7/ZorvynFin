# ZorvynFi - Finance Dashboard

A modern, clean, and fully responsive frontend-only Finance Dashboard built with React, Vite, and Tailwind CSS. 

## 🚀 Features

- **Dashboard Overview:** Instantly view your total balance, income, and expenses via summary cards.
- **Time-Based Visualizations:** Track your month-to-month cash flow visually using an interactive Area Chart.
- **Categorical Breakdown:** Understand your spending habits with a colorful Recharts-powered pie chart.
- **Smart Insights:** Get dynamic AI-like observations (e.g., highlighting positive balance, or warning about higher expenses than income).
- **Transactions Management:** View, search, filter, and sort a robust list of mock transactions.
- **Role-Based UI:** Toggle between **Viewer** and **Admin** modes.
  - **Viewer:** Explore data and charts passively.
  - **Admin:** Ability to effortlessly add and delete real-time mocking entries.
- **Persistent Storage:** Uses the browser's `localStorage` so your transactions and role seamlessly persist on reload.
- **Polished UX:** Designed with best practices in modern SaaS interfaces—smooth hover states, soft shadows, rounded corners, and minimal layouts.

## 🛠 Tech Stack

- **ReactJS (Functional Components & Hooks)**
- **Vite** (Next generation frontend tooling)
- **Tailwind CSS v4** (Utility-first framework for rapid responsive styling)
- **Recharts** (Declarative charts)
- **Lucide-React** (Lightweight and beautiful vector icons)
- **Context API** (State Management)
- **Local Storage API** (Data Persistence)

## 📦 Setup Instructions

Requires [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone or Download the Repository**
2. **Install Dependencies:**
   ```bash
   npm install
   ```
3. **Run the Development Server:**
   ```bash
   npm run dev
   ```
4. Open the displayed local server link (e.g., `http://localhost:5173/`) in your browser to view the application.

## 👥 Role Behavior

The application mocks an authorization level to demonstrate conditional UI rendering:
- Click the **Role Switcher** at the top right of the navigation header.
- **Viewer Role**: Defaults to this role. "Add Transaction" button is disabled/hidden, and "Delete" icons do not render on the table rows.
- **Admin Role**: Unlocks the ability to add new expenses and incomes via an interactive modal. Enables deletion functionality directly on individual transaction items.

## 🔮 Future Improvements

1. **Backend Integration:** Connect an API (Node.js/Express or Firebase) to manage secure user authentication, persistent cloud storage, and actual transaction sync.
2. **Advanced Filtering:** Allow filtering by specific date ranges instead of simply sorting.
3. **Dark Mode:** Expand the Tailwind configurations and state to support an elegant dark mode toggle.
4. **Editable Transactions:** Allow Admin logic to "Edit" amounts or categories for correcting mistakes without deletion.
5. **Pagination/Virtualization:** For users tracking thousands of events, implement a paginated view or infinite scroll on the transaction table for optimal performance.
