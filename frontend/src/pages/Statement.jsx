import { useState, useEffect } from 'react'
import api from '../context/api'
import Navbar from '../components/Navbar'
import './Statement.css'

const Statement = () => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      setError('')
      setLoading(true)
      
      const response = await api.get('/account/statement')
      
      if (response.data.success) {
        setTransactions(response.data.data.transactions)
      }
    } catch (err) {
      setError('Failed to load transactions. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date)
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  return (
    <div className="statement-page">
      <Navbar />
      
      <div className="statement-container container">
        <div className="page-header">
          <h1>📊 Account Statement</h1>
          <p>View all your transactions</p>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="statement-actions mb-2">
          <button onClick={fetchTransactions} className="btn btn-secondary">
            🔄 Refresh
          </button>
        </div>

        <div className="card statement-card">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading transactions...</p>
            </div>
          ) : transactions.length === 0 ? (
            <div className="no-transactions">
              <div className="empty-state-icon">💸</div>
              <h3>No Transactions Yet</h3>
              <p>Your transaction history will appear here</p>
            </div>
          ) : (
            <div className="transactions-table-wrapper">
              <table className="transactions-table">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>From</th>
                    <th>To</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr 
                      key={tx.id} 
                      className={`transaction-row ${tx.type}`}
                    >
                      <td className="datetime-cell">
                        <div className="date">{formatDate(tx.createdAt)}</div>
                        <div className="time">{formatTime(tx.createdAt)}</div>
                      </td>
                      <td>
                        <span className={`transaction-badge ${tx.type}`}>
                          {tx.type === 'credit' ? '↑ Credit' : '↓ Debit'}
                        </span>
                      </td>
                      <td className={`amount-cell ${tx.type}`}>
                        {tx.type === 'credit' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </td>
                      <td className="party-cell">
                        <div className="party-avatar">
                          {tx.from.charAt(0).toUpperCase()}
                        </div>
                        <div className="party-name">{tx.from}</div>
                      </td>
                      <td className="party-cell">
                        <div className="party-avatar">
                          {tx.to.charAt(0).toUpperCase()}
                        </div>
                        <div className="party-name">{tx.to}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="transaction-summary card mt-3">
          <h3>📈 Transaction Summary</h3>
          <div className="summary-grid">
            <div className="summary-item credit">
              <div className="summary-label">Total Credits</div>
              <div className="summary-value">
                {formatCurrency(
                  transactions
                    .filter(tx => tx.type === 'credit')
                    .reduce((sum, tx) => sum + tx.amount, 0)
                )}
              </div>
            </div>
            <div className="summary-item debit">
              <div className="summary-label">Total Debits</div>
              <div className="summary-value">
                {formatCurrency(
                  transactions
                    .filter(tx => tx.type === 'debit')
                    .reduce((sum, tx) => sum + tx.amount, 0)
                )}
              </div>
            </div>
            <div className="summary-item total">
              <div className="summary-label">Total Transactions</div>
              <div className="summary-value">{transactions.length}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statement
