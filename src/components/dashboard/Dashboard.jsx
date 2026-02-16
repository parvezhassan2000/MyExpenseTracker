import React, { useState, useContext, useEffect } from 'react';
import AuthContext from '../../store/auth-context';
import ExpenseForm from './Expense/ExpenseForm';
import ExpenseList from './Expense/ExpenseList';
import './Dashboard.css';

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState(5000);
  const authCtx = useContext(AuthContext);

  useEffect(() => {
    // Load expenses from localStorage on mount
    const savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses) {
      const parsedExpenses = JSON.parse(savedExpenses);
      setExpenses(parsedExpenses);
      calculateTotal(parsedExpenses);
    }
  }, []);

  useEffect(() => {
    // Save expenses to localStorage whenever they change
    localStorage.setItem('expenses', JSON.stringify(expenses));
    calculateTotal(expenses);
  }, [expenses]);

  const calculateTotal = (expenseList) => {
    const total = expenseList.reduce((sum, expense) => sum + expense.amount, 0);
    setTotalSpent(total);
  };

  const handleAddExpense = (newExpense) => {
    setExpenses(prev => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const handleUpdateExpense = (updatedExpense) => {
    setExpenses(prev => 
      prev.map(expense => 
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    );
  };

  const getExpensesByCategory = () => {
    const categories = {};
    expenses.forEach(expense => {
      categories[expense.category] = (categories[expense.category] || 0) + expense.amount;
    });
    return categories;
  };

  const expensesByCategory = getExpensesByCategory();
  const budgetProgress = (totalSpent / monthlyBudget) * 100;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome back, {authCtx.email.split('@')[0]}!</h1>
          <p>Track your expenses and manage your budget effectively</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Spent</span>
            <span className="stat-value">₹{totalSpent.toFixed(2)}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <line x1="6" y1="8" x2="18" y2="8"></line>
              <line x1="6" y1="12" x2="18" y2="12"></line>
              <line x1="6" y1="16" x2="12" y2="16"></line>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Expenses</span>
            <span className="stat-value">{expenses.length}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
              <path d="M12 2v20M17 5H9.5a7 7 0 1 0 0 14H17"></path>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-label">Budget Progress</span>
            <span className="stat-value">{budgetProgress.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="left-column">
          <ExpenseForm onAddExpense={handleAddExpense} />
        </div>

        <div className="right-column">
          <div className="category-breakdown">
            <h2>Category Breakdown</h2>
            <div className="category-charts">
              {Object.entries(expensesByCategory).map(([category, amount]) => (
                <div key={category} className="category-item">
                  <div className="category-header">
                    <span className="category-name">{category}</span>
                    <span className="category-amount">₹{amount.toFixed(2)}</span>
                  </div>
                  <div className="category-bar">
                    <div 
                      className="category-progress" 
                      style={{ 
                        width: `${(amount / totalSpent) * 100}%`,
                        background: getCategoryColor(category)
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ExpenseList 
        expenses={expenses} 
        onDelete={handleDeleteExpense}
        onUpdate={handleUpdateExpense}
      />
    </div>
  );
}

// Helper function to get category colors
const getCategoryColor = (category) => {
  const colors = {
    'Food': '#FF6B6B',
    'Petrol': '#4ECDC4',
    'Salary': '#45B7D1',
    'Entertainment': '#95E1D3',
    'Shopping': '#F3A683',
    'Utilities': '#D2DAFF',
    'Healthcare': '#B8E994',
    'Transportation': '#F8B733',
    'Education': '#6C5CE7',
    'Other': '#A29BFE'
  };
  return colors[category] || '#6C5CE7';
};

export default Dashboard;