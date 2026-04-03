const prisma = require('../prisma')

const getTransactions = async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'desc' }
    })
    res.json(transactions)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category } = req.body
    const transaction = await prisma.transaction.create({
      data: { title, amount: parseFloat(amount), type, category, userId: req.userId }
    })
    res.json(transaction)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const deleteTransaction = async (req, res) => {
  try {
    await prisma.transaction.delete({
      where: { id: parseInt(req.params.id), userId: req.userId }
    })
    res.json({ message: 'Deleted successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getTransactions, createTransaction, deleteTransaction }