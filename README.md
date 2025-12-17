# Finance Tracker App

A modern finance tracking application built with React, Vite, and Dexie.js for local storage. Track your income without needing a backend database.

## Features

- 📊 **Dashboard**: View total income, entry count, and category breakdown
- 💰 **Income Tracking**: Add, view, and delete income entries
- 🏷️ **Categories**: Organize income by categories (Salary, Freelance, Investment, etc.)
- 💾 **Local Storage**: All data stored locally using IndexedDB via Dexie.js
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 🔄 **Real-time Updates**: Live queries that automatically update the UI

## Income Schema

Each income entry contains:
- `id`: Auto-incremented unique identifier
- `amount`: Income amount (number)
- `category`: Income category (string)
- `date`: Date of income (ISO date string)
- `description`: Optional description (string)

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Dexie.js** - IndexedDB wrapper for local storage
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── db/
│   └── db.js                 # Dexie database configuration
├── hooks/
│   └── IncomeHooks.js        # Custom hook for income operations
├── pages/
│   ├── Home.jsx              # Dashboard with summary and recent income
│   └── Income.jsx            # Income management page
├── components/
│   ├── Header.jsx            # Navigation header
│   └── Footer.jsx            # Footer component
├── App.jsx                   # Main app with routing
└── main.jsx                  # App entry point
```

## Usage

### Adding Income

1. Navigate to the "Income" page
2. Fill in the required fields:
   - Amount (required)
   - Category (required)
   - Date (defaults to today)
   - Description (optional)
3. Click "Add Income"

### Viewing Income

- **Dashboard**: See total income, number of entries, category breakdown, and 5 most recent entries
- **Income Page**: View complete list of all income entries in a table format

### Deleting Income

On the Income page, click the "Delete" button next to any entry and confirm the action.

## Features Breakdown

### Dashboard (Home)
- Total income summary card
- Total number of entries
- Number of categories used
- Income breakdown by category with percentage bars
- 5 most recent income entries

### Income Page
- Form to add new income entries
- Complete table of all income entries
- Ability to delete entries
- Sorted by date (newest first)

### Database Operations
The `useIncome` hook provides:
- `incomeList` - Live query of all income entries
- `addIncome(data)` - Add new income entry
- `updateIncome(id, data)` - Update existing entry
- `deleteIncome(id)` - Delete entry
- `getTotalIncome()` - Calculate total income
- `getIncomeByCategory()` - Group income by category

## Best Practices Implemented

1. **IndexedDB via Dexie.js**: Reliable local storage that persists across sessions
2. **Live Queries**: Automatic UI updates when data changes
3. **Error Handling**: Try-catch blocks for database operations
4. **Form Validation**: Required fields and proper input types
5. **Responsive Design**: Mobile-friendly layout with Tailwind CSS
6. **Component Organization**: Separation of concerns with hooks, pages, and components
7. **Date Handling**: ISO date format for consistency
8. **Currency Formatting**: Proper number formatting with Intl API

## Browser Compatibility

Works in all modern browsers that support IndexedDB:
- Chrome/Edge 24+
- Firefox 16+
- Safari 10+
- Opera 15+

## Future Enhancements

Potential features to add:
- Expense tracking
- Budget planning
- Data export/import
- Charts and visualizations
- Multiple currency support
- Recurring income entries
- Search and filtering

## License

MIT
