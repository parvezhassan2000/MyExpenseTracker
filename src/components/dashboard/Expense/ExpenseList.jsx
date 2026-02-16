import React, { useState } from 'react';
import './ExpenseList.css';

const ExpenseList = ({ expenses, onDelete, onUpdate }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    amount: '',
    description: '',
    category: ''
  });

  if (expenses.length === 0) {
    return (
      <div className="no-expenses">
        <div className="no-expenses-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        </div>
        <h3>No expenses recorded yet</h3>
        <p>Add your first expense to get started!</p>
      </div>
    );
  }

  // Group expenses by date
  const groupedExpenses = expenses.reduce((acc, expense) => {
    const date = expense.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(expense);
    return acc;
  }, {});

  // Sort dates in descending order (newest first)
  const sortedDates = Object.keys(groupedExpenses).sort((a, b) => new Date(b) - new Date(a));

  const handleEditClick = (expense) => {
    setEditingId(expense.id);
    setEditForm({
      amount: expense.amount,
      description: expense.description,
      category: expense.category
    });
  };

  const handleEditSubmit = (e, expenseId) => {
    e.preventDefault();
    const updatedExpense = {
      ...expenses.find(e => e.id === expenseId),
      ...editForm,
      amount: parseFloat(editForm.amount)
    };
    onUpdate(updatedExpense);
    setEditingId(null);
  };

  const handleDeleteClick = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(id);
    }
  };

  const categories = [
    'Food', 'Petrol', 'Salary', 'Entertainment', 'Shopping',
    'Utilities', 'Healthcare', 'Transportation', 'Education', 'Other'
  ];

  return (
    <div className="expense-list-container">
      <div className="list-header">
        <h2>Your Expenses</h2>
        <span className="expense-count">{expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'}</span>
      </div>
      
      {sortedDates.map((date) => (
        <div key={date} className="expense-date-group">
          <h3 className="expense-date">
            {new Date(date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
          
          <div className="expenses-grid">
            {groupedExpenses[date].map((expense) => (
              <div 
                key={expense.id} 
                className={`expense-item ${editingId === expense.id ? 'editing' : ''}`}
              >
                {editingId === expense.id ? (
                  <form onSubmit={(e) => handleEditSubmit(e, expense.id)} className="edit-form">
                    <div className="edit-row">
                      <input
                        type="number"
                        value={editForm.amount}
                        onChange={(e) => setEditForm({...editForm, amount: e.target.value})}
                        min="0"
                        step="0.01"
                        required
                      />
                      <select
                        value={editForm.category}
                        onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                        required
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      value={editForm.description}
                      onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                      maxLength="100"
                      required
                    />
                    <div className="edit-actions">
                      <button type="submit" className="save-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Save
                      </button>
                      <button 
                        type="button" 
                        className="cancel-btn"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="expense-header">
                      <span className="expense-category-badge" style={{ backgroundColor: getCategoryColor(expense.category) }}>
                        {getCategoryIcon(expense.category)}
                      </span>
                      <span className="expense-amount">₹{expense.amount.toFixed(2)}</span>
                    </div>
                    <p className="expense-description">{expense.description}</p>
                    <div className="expense-meta">
                      <span className="expense-time">
                        {new Date(expense.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <div className="expense-actions">
                        <button 
                          onClick={() => handleEditClick(expense)}
                          className="action-btn edit-btn"
                          title="Edit"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(expense.id)}
                          className="action-btn delete-btn"
                          title="Delete"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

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

const getCategoryIcon = (category) => {
  const icons = {
    'Food': '🍽️',
    'Petrol': '⛽',
    'Salary': '💰',
    'Entertainment': '🎬',
    'Shopping': '🛍️',
    'Utilities': '💡',
    'Healthcare': '🏥',
    'Transportation': '🚗',
    'Education': '📚',
    'Other': '📦'
  };
  return icons[category] || '📦';
};

export default ExpenseList;