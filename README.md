# FinTrack — Premium Finance Dashboard

![FinTrack Dashboard](public/favicon.svg)

> A modern, animated, and fully responsive finance dashboard application built as an assignment submission. Designed with user experience, beautiful aesthetics, and solid architecture in mind.

## 🌟 Overview

FinTrack is a comprehensive finance tracking interface designed to help users understand their financial activity. It features a complete design system without relying on generic frameworks like Tailwind CSS or MUI. Instead, it uses a bespoke, pure CSS glassmorphism aesthetic built on a curated Emerald/Zinc color palette. 

The application is fully client-side (no backend required) and handles robust state management natively through React Context and `useReducer`, with full data persistence via `localStorage`.

### 🎯 Key Requirements Met

1. **Dashboard Overview**: Highly visual cards for Total Balance, Income, Expenses, and Savings rate. Includes an area chart for 6-month balance trends and a custom animated donut chart for categorical spending breakdown.
2. **Transactions Section**: A robust transactions table with sortable columns, real-time search, multi-faceted filtering (date, type, category), and full CRUD functionality. 
3. **Basic Role-Based UI (RBAC)**: An interactive "Admin vs Viewer" Role Switcher on the top right. Viewers are restricted to read-only access, while Admins surface Add/Edit/Delete actions and CSV export functionalities.
4. **Insights Section**: Deep analytical breakdowns including "Highest Spending Category", a grouped bar chart for monthly comparisons, budget utilization radar charts, and dynamic financial tips.
5. **State Management**: A scalable React Context + `useReducer` architecture that acts centrally and avoids prop drilling. 
6. **UI and UX Expectations**: A premium completely-custom aesthetic featuring smooth micro-interactions, responsive sidebars, animated page transitions, skeleton loaders, and graceful empty states.
 
### ✨ Extra Enhancements Included
- **Dark & Light Mode Toggle** (with persistence)
- **Data Persistence** (Local Storage keeping everything synced across tabs)
- **Rich Mock Data** (Over 70 realistic transactions mimicking 6 months of use)
- **CSV Data Export** (Admin-only capability to download reports)
- **Smooth Animations** (Custom CSS Keyframes for charts, counters, and toasts)

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 18, Vite
- **Routing**: React Router v6
- **Styling**: Pure CSS (CSS Modules, Custom Properties, Keyframe Animations)
- **State**: React Context API, `useReducer`
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Utilities**: Native `Intl` & `Date` APIs
- **Icons**: `lucide-react`

### 📂 Structure

The project adheres to a scalable, modular structure typical for enterprise React apps:
- `/src/components` — Divided by domain features (`/dashboard`, `/transactions`, `/insights`, `/layout`, `/shared`)
- `/src/context` — State + Theme Providers
- `/src/styles` — The bespoke CSS Design System tokens and globals
- `/src/pages` — Core application routes
- `/src/utils` — Pure formatting/exporting helper functions

---

## 🚀 Setup & Installation

Follow these steps to run the application locally.

### Prerequisites
Make sure you have Node.js (v16+) and npm installed. 

### 1. Clone & Install
```bash
# Clone the repository
git clone <your-github-repo-url>
cd finance-dashboard

# Install dependencies
npm install
```

### 2. Run the Development Server
```bash
# Start Vite server
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Build for Production
To test the production build locally:
```bash
npm run build
npm run preview
```

---

## 💡 How to Interact with the App

1. **Try Role Switching**: Look at the top-right corner on any page and click the `Admin/Viewer` badge. Notice how the `+ Add Transaction` buttons disappear, row actions vanish, and CSV exports are hidden when in Viewer mode.
2. **Toggle Theme**: Click the Sun/Moon icon on the top right. 
3. **Interact with Data**: Go to the *Transactions* page, add a completely new transaction. Notice the Success toast, then go back to the *Dashboard* and see how your new data immediately impacts the Total Balance, Savings Rate, and Charts.
4. **Trigger Empty States**: Delete all transactions (or clear your Local Storage) to see how gracefully the application handles zero-data scenarios under every widget.
5. **Export Data**: As an Admin, click the "Export CSV" button to download a formatted spreadsheet of the currently filtered transactions.

---

*Designed and engineered with attention to detail.*
