import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../context/api'
import Navbar from '../components/Navbar'
import './SendMoney.css'

const SendMoney = () => {
  const [formData, setFormData] = useState({
    receiverEmail: '',
    amount: ''
  })
  
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [balance, setBalance] = useState(null)
  
  const { updateUserBalance } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
    fetchBalance()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await api.get('/account/users')
      
      if (response.data.success) {
        setUsers(response.data.data.users)
      }
    } catch (err) {
      console.error('Error fetching users:', err)
    }
  }

  const fetchBalance = async () => {
    try {
      const response = await api.get('/account/balance')
      
      if (response.data.success) {
        setBalance(response.data.data.balance)
      }
    } catch (err) {
      console.error('Error fetching balance:', err)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
    setSuccess('')
  }

  const handleQuickSelect = (email) => {
    setFormData({
      ...formData,
      receiverEmail: email
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!formData.receiverEmail || !formData.amount) {
      setError('Please fill in all fields')
      return
    }

    const amount = parseFloat(formData.amount)
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount')
      return
    }

    if (amount > balance) {
      setError('Insufficient balance for this transfer')
      return
    }

    setLoading(true)
    
    try {
      const response = await api.post('/account/transfer', {
        receiverEmail: formData.receiverEmail,
        amount: amount
      })
      
      if (response.data.success) {
        setSuccess(`₹${amount} transferred successfully to ${response.data.data.receiver}!`)
        setFormData({ receiverEmail: '', amount: '' })
        fetchBalance()
        
        // Update context balance
        updateUserBalance(response.data.data.newBalance)
        
        setTimeout(() => {
          navigate('/statement')
        }, 2000)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed. Please try again.')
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
    <div className="send-money-page">
      <Navbar />
      
      <div className="send-money-container container">
        <div className="page-header">
          <h1>💸 Send Money</h1>
          <p>Transfer money instantly to other users</p>
        </div>

        <div className="send-money-content">
          <div className="send-money-form-section">
            <div className="card">
              <div className="balance-info">
                <span>Available Balance:</span>
                <span className="balance-amount">{formatCurrency(balance)}</span>
              </div>

              <form onSubmit={handleSubmit}>
                {error && <div className="error">{error}</div>}
                {success && <div className="success">{success}</div>}

                <div className="form-group">
                  <label htmlFor="receiverEmail">Receiver Email</label>
                  <input
                    type="email"
                    id="receiverEmail"
                    name="receiverEmail"
                    className="input"
                    value={formData.receiverEmail}
                    onChange={handleChange}
                    placeholder="Enter receiver's email"
                    disabled={loading}
                    list="users-list"
                  />
                  <datalist id="users-list">
                    {users.map(user => (
                      <option key={user.id} value={user.email}>
                        {user.name} - {user.email}
                      </option>
                    ))}
                  </datalist>
                </div>

                <div className="form-group">
                  <label htmlFor="amount">Amount (₹)</label>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    className="input"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    min="1"
                    step="0.01"
                    disabled={loading}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-full"
                  disabled={loading}
                >
                  {loading ? <span className="spinner-small"></span> : 'Transfer Money'}
                </button>
              </form>
            </div>
          </div>

          <div className="quick-recipients-section">
            <div className="card">
              <h3>Quick Recipients</h3>
              <p className="section-desc">Click to select a recipient</p>
              
              {users.length === 0 ? (
                <div className="no-users">
                  <p>No other users found</p>
                  <p className="small-text">Share your email to receive money!</p>
                </div>
              ) : (
                <div className="recipients-list">
                  {users.map(user => (
                    <div 
                      key={user.id} 
                      className="recipient-item"
                      onClick={() => handleQuickSelect(user.email)}
                    >
                      <div className="recipient-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="recipient-info">
                        <div className="recipient-name">{user.name}</div>
                        <div className="recipient-email">{user.email}</div>
                      </div>
                      <button className="select-btn">Select</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="transfer-tips card mt-3">
          <h3>💡 Transfer Tips</h3>
          <ul>
            <li>Double-check the receiver's email before transferring</li>
            <li>Transfers are instant and cannot be reversed</li>
            <li>Make sure you have sufficient balance</li>
            <li>You can view all transactions in your account statement</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default SendMoney
