import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../context/api'
import Navbar from '../components/Navbar'
import './Dashboard.css'

const Dashboard = () => {
  const { user, updateUserBalance } = useAuth()
  const [balance, setBalance] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchBalance()
  }, [])

  const fetchBalance = async () => {
    try {
      setError('')
      const response = await api.get('/account/balance')
      
      if (response.data.success) {
        setBalance(response.data.data.balance)
        updateUserBalance(response.data.data.balance)
      }
    } catch (err) {
      setError('Failed to load balance. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  return (
    <div className="dashboard-page">
      <Navbar />
      
      <div className="dashboard-container container">
        <div className="dashboard-header">
          <h1>Welcome, {user?.name}! 👋</h1>
          <p>Manage your account with ease</p>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="dashboard-cards">
          <div className="balance-card card highlight">
            <div className="card-icon">💰</div>
            <h3>Current Balance</h3>
            {loading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
              </div>
            ) : (
              <p className="balance-amount">{formatCurrency(balance)}</p>
            )}
            <button onClick={fetchBalance} className="btn btn-secondary btn-sm">
              Refresh
            </button>
          </div>

          <Link to="/send-money" className="action-card card">
            <div className="card-icon">💸</div>
            <h3>Send Money</h3>
            <p>Transfer money to other users</p>
            <span className="card-link">Send Now →</span>
          </Link>

          <Link to="/statement" className="action-card card">
            <div className="card-icon">📊</div>
            <h3>Account Statement</h3>
            <p>View your transaction history</p>
            <span className="card-link">View Statement →</span>
          </Link>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <Link to="/send-money" className="quick-action-btn">
              <span className="quick-action-icon">💳</span>
              <span>Transfer Funds</span>
            </Link>
            <Link to="/statement" className="quick-action-btn">
              <span className="quick-action-icon">📋</span>
              <span>View Transactions</span>
            </Link>
            <a href="#" onClick={(e) => { e.preventDefault(); fetchBalance() }} className="quick-action-btn">
              <span className="quick-action-icon">🔄</span>
              <span>Refresh Balance</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
