import React, { useState } from 'react';
import './ExpenseForm.css';

const ExpenseForm = ({ onAddExpense }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Food');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: 'Food', icon: '🍽️' },
    { value: 'Petrol', icon: '⛽' },
    { value: 'Salary', icon: '💰' },
    { value: 'Entertainment', icon: '🎬' },
    { value: 'Shopping', icon: '🛍️' },
    { value: 'Utilities', icon: '💡' },
    { value: 'Healthcare', icon: '🏥' },
    { value: 'Transportation', icon: '🚗' },
    { value: 'Education', icon: '📚' },
    { value: 'Other', icon: '📦' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!amount || !description) {
      setError('Please fill in all fields');
      return;
    }
    
    const amountValue = parseFloat(amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      setError('Please enter a valid amount greater than 0');
      return;
    }
    
    if (description.trim().length < 3) {
      setError('Description must be at least 3 characters');
      return;
    }
    
    setIsSubmitting(true);
    setError('');

    try {
      // Create expense object
      const newExpense = {
        id: Date.now(),
        amount: amountValue,
        description: description.trim(),
        category,
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString()
      };
      
      // Add expense with animation delay
      await new Promise(resolve => setTimeout(resolve, 300));
      onAddExpense(newExpense);
      
      // Reset form
      setAmount('');
      setDescription('');
      setCategory('Food');
      
    } catch (err) {
      setError('Failed to add expense. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="expense-form-container">
      <div className="form-header">
        <h2>Add New Expense</h2>
        <p>Track your daily spending</p>
      </div>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">
              <span>Amount</span>
              <span className="required">*</span>
            </label>
            <div className="input-with-icon">
              <span className="currency-symbol">₹</span>
              <input
                type="number"
                id="amount"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
                step="0.01"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category">
              <span>Category</span>
              <span className="required">*</span>
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              disabled={isSubmitting}
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.icon} {cat.value}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="form-group full-width">
          <label htmlFor="description">
            <span>Description</span>
            <span className="required">*</span>
          </label>
          <input
            type="text"
            id="description"
            placeholder="What was this expense for?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength="100"
            required
            disabled={isSubmitting}
          />
          <div className="char-counter">{description.length}/100</div>
        </div>
        
        <button 
          type="submit" 
          className="add-expense-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="btn-loading">
              <span className="spinner"></span>
              Adding...
            </span>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Add Expense
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;