import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const API = 'https://budget-tracker-api-fol4.onrender.com/api'
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']
const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Work', 'Health', 'Other']

export default function Dashboard() {
  const { user, token, logout } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [form, setForm] = useState({ title: '', amount: '', type: 'expense', category: 'Food' })
  const [loading, setLoading] = useState(false)

  const headers = { Authorization: `Bearer ${token}` }

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(`${API}/transactions`, { headers })
      setTransactions(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => { fetchTransactions() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${API}/transactions`, form, { headers })
      setForm({ title: '', amount: '', type: 'expense', category: 'Food' })
      await fetchTransactions()
    } catch (err) {
      console.log(err)
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/transactions/${id}`, { headers })
      await fetchTransactions()
    } catch (err) {
      console.log(err)
    }
  }

  const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0)
  const balance = income - expenses

  const categoryData = CATEGORIES.map(cat => ({
    name: cat,
    value: transactions.filter(t => t.category === cat && t.type === 'expense').reduce((a, b) => a + b.amount, 0)
  })).filter(d => d.value > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-semibold text-gray-800">Budget Tracker</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">Hi, {user.name}</span>
          <button onClick={logout} className="text-sm text-red-500 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Balance</p>
            <p className={`text-2xl font-semibold ${balance >= 0 ? 'text-gray-800' : 'text-red-500'}`}>${balance.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Income</p>
            <p className="text-2xl font-semibold text-green-500">${income.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Expenses</p>
            <p className="text-2xl font-semibold text-red-500">${expenses.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm font-medium text-gray-700 mb-4">Add transaction</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Title"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Amount"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                required
              />
              <select
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <select
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add transaction'}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm font-medium text-gray-700 mb-4">Spending by category</p>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name }) => name}>
                    {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-gray-400 text-center mt-16">No expense data yet</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <p className="text-sm font-medium text-gray-700 mb-4">Recent transactions</p>
          {transactions.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No transactions yet — add one above!</p>
          ) : (
            <div className="space-y-2">
              {transactions.map(t => (
                <div key={t.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-700">{t.title}</p>
                    <p className="text-xs text-gray-400">{t.category} · {new Date(t.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                    </span>
                    <button onClick={() => handleDelete(t.id)} className="text-xs text-gray-400 hover:text-red-500 transition">✕</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}