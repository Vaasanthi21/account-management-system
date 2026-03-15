import { supabase } from '../config/supabaseClient.js'

export const getBalance = async (req, res) => {
  try {
    const userId = req.userId

    const { data: user, error } = await supabase
      .from('users')
      .select('balance')
      .eq('id', userId)
      .single()

    if (error || !user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      })
    }

    res.json({
      success: true,
      data: {
        balance: user.balance
      }
    })
  } catch (error) {
    console.error('Get balance error:', error)
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    })
  }
}

export const getStatement = async (req, res) => {
  try {
    const userId = req.userId

    // Get all transactions where user is sender or receiver
    const { data: transactions, error } = await supabase
      .from('transactions')
      .select(`
        id,
        amount,
        transaction_type,
        created_at,
        sender_id,
        receiver_id,
        sender:sender_id (name),
        receiver:receiver_id (name)
      `)
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Get statement error:', error)
      return res.status(500).json({ 
        success: false, 
        message: 'Error fetching transactions' 
      })
    }

    // Format transactions
    const formattedTransactions = transactions.map(tx => ({
      id: tx.id,
      date: new Date(tx.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      type: tx.transaction_type,
      amount: tx.amount,
      from: tx.sender?.name || 'N/A',
      to: tx.receiver?.name || 'N/A',
      createdAt: tx.created_at
    }))

    res.json({
      success: true,
      data: {
        transactions: formattedTransactions
      }
    })
  } catch (error) {
    console.error('Get statement error:', error)
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    })
  }
}

export const transferMoney = async (req, res) => {
  try {
    const { receiverEmail, amount } = req.body
    const senderId = req.userId

    // Validate input
    if (!receiverEmail || !amount || amount <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid receiver email or amount' 
      })
    }

    // Start a transaction-like flow
    // 1. Get sender details
    const { data: sender, error: senderError } = await supabase
      .from('users')
      .select('id, balance')
      .eq('id', senderId)
      .single()

    if (senderError || !sender) {
      return res.status(404).json({ 
        success: false, 
        message: 'Sender not found' 
      })
    }

    // 2. Check if sender has sufficient balance
    if (sender.balance < amount) {
      return res.status(400).json({ 
        success: false, 
        message: 'Insufficient balance' 
      })
    }

    // 3. Get receiver details
    const { data: receiver, error: receiverError } = await supabase
      .from('users')
      .select('id, balance')
      .eq('email', receiverEmail)
      .single()

    if (receiverError || !receiver) {
      return res.status(404).json({ 
        success: false, 
        message: 'Receiver not found. Please ensure the email is registered.' 
      })
    }

    // 4. Check if trying to send to self
    if (senderId === receiver.id) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot transfer money to yourself' 
      })
    }

    // 5. Update sender balance (debit)
    const newSenderBalance = sender.balance - amount
    const { error: updateSenderError } = await supabase
      .from('users')
      .update({ balance: newSenderBalance })
      .eq('id', senderId)

    if (updateSenderError) {
      console.error('Update sender error:', updateSenderError)
      return res.status(500).json({ 
        success: false, 
        message: 'Error updating sender balance' 
      })
    }

    // 6. Update receiver balance (credit)
    const newReceiverBalance = receiver.balance + amount
    const { error: updateReceiverError } = await supabase
      .from('users')
      .update({ balance: newReceiverBalance })
      .eq('id', receiver.id)

    if (updateReceiverError) {
      console.error('Update receiver error:', updateReceiverError)
      // Rollback sender balance
      await supabase
        .from('users')
        .update({ balance: sender.balance })
        .eq('id', senderId)
      
      return res.status(500).json({ 
        success: false, 
        message: 'Error updating receiver balance' 
      })
    }

    // 7. Create transaction records (debit for sender)
    const { error: insertDebitError } = await supabase
      .from('transactions')
      .insert([{
        sender_id: senderId,
        receiver_id: receiver.id,
        amount: amount,
        transaction_type: 'debit'
      }])

    if (insertDebitError) {
      console.error('Insert debit transaction error:', insertDebitError)
    }

    // 8. Create transaction records (credit for receiver)
    const { error: insertCreditError } = await supabase
      .from('transactions')
      .insert([{
        sender_id: senderId,
        receiver_id: receiver.id,
        amount: amount,
        transaction_type: 'credit'
      }])

    if (insertCreditError) {
      console.error('Insert credit transaction error:', insertCreditError)
    }

    res.json({
      success: true,
      message: 'Money transferred successfully',
      data: {
        amount,
        receiver: receiver.name,
        newBalance: newSenderBalance
      }
    })
  } catch (error) {
    console.error('Transfer error:', error)
    res.status(500).json({ 
      success: false, 
      message: 'Server error during transfer' 
    })
  }
}

export const getAllUsers = async (req, res) => {
  try {
    const currentUserId = req.userId

    // Get all users except the current user
    const { data: users, error } = await supabase
      .from('users')
      .select('id, name, email')
      .neq('id', currentUserId)

    if (error) {
      console.error('Get users error:', error)
      return res.status(500).json({ 
        success: false, 
        message: 'Error fetching users' 
      })
    }

    res.json({
      success: true,
      data: {
        users
      }
    })
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    })
  }
}
