import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface Signal {
  id: string
  asset: string
  type: 'forex' | 'crypto'
  action: 'buy' | 'sell'
  entry_price: number
  take_profit: number
  stop_loss: number
  status: 'active' | 'completed' | 'cancelled'
  result: 'profit' | 'loss' | 'pending'
  created_at: string
}

const AdminSignals = () => {
  const [signals, setSignals] = useState<Signal[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    asset: '',
    type: 'forex' as 'forex' | 'crypto',
    action: 'buy' as 'buy' | 'sell',
    entry_price: '',
    take_profit: '',
    stop_loss: '',
  })

  useEffect(() => {
    fetchSignals()
  }, [])

  const fetchSignals = async () => {
    try {
      const { data, error } = await supabase
        .from('trading_signals')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setSignals(data || [])
    } catch (error) {
      console.error('Error fetching signals:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const { error } = await supabase.from('trading_signals').insert({
        ...formData,
        entry_price: parseFloat(formData.entry_price),
        take_profit: parseFloat(formData.take_profit),
        stop_loss: parseFloat(formData.stop_loss),
        status: 'active',
        result: 'pending',
      })

      if (error) throw error
      
      setShowForm(false)
      setFormData({
        asset: '',
        type: 'forex',
        action: 'buy',
        entry_price: '',
        take_profit: '',
        stop_loss: '',
      })
      fetchSignals()
    } catch (error: any) {
      console.error('Error creating signal:', error)
      alert(error.message)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this signal?')) return

    try {
      const { error } = await supabase.from('trading_signals').delete().eq('id', id)
      if (error) throw error
      fetchSignals()
    } catch (error) {
      console.error('Error deleting signal:', error)
    }
  }

  const updateStatus = async (id: string, status: Signal['status'], result: Signal['result']) => {
    try {
      const { error } = await supabase
        .from('trading_signals')
        .update({ status, result })
        .eq('id', id)

      if (error) throw error
      fetchSignals()
    } catch (error) {
      console.error('Error updating signal:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Trading Signals</h1>
            <p className="text-gray-600 mt-2">Manage forex and crypto trading signals</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Signal
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Create New Signal</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset</label>
                  <input
                    type="text"
                    required
                    value={formData.asset}
                    onChange={(e) => setFormData({ ...formData, asset: e.target.value })}
                    className="input"
                    placeholder="EUR/USD or BTC/USD"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="input"
                  >
                    <option value="forex">Forex</option>
                    <option value="crypto">Crypto</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Action</label>
                  <select
                    value={formData.action}
                    onChange={(e) => setFormData({ ...formData, action: e.target.value as any })}
                    className="input"
                  >
                    <option value="buy">Buy</option>
                    <option value="sell">Sell</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Entry Price</label>
                  <input
                    type="number"
                    step="0.00001"
                    required
                    value={formData.entry_price}
                    onChange={(e) => setFormData({ ...formData, entry_price: e.target.value })}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Take Profit</label>
                  <input
                    type="number"
                    step="0.00001"
                    required
                    value={formData.take_profit}
                    onChange={(e) => setFormData({ ...formData, take_profit: e.target.value })}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stop Loss</label>
                  <input
                    type="number"
                    step="0.00001"
                    required
                    value={formData.stop_loss}
                    onChange={(e) => setFormData({ ...formData, stop_loss: e.target.value })}
                    className="input"
                  />
                </div>
              </div>

              <div className="flex space-x-4">
                <button type="submit" className="btn btn-primary">Create Signal</button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : signals.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600">No signals yet. Create your first signal!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {signals.map((signal) => (
              <div key={signal.id} className="card hover:shadow-lg transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{signal.asset}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        signal.action === 'buy'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {signal.action.toUpperCase()}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                        {signal.type.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <div className="text-sm text-gray-600">Entry</div>
                        <div className="font-semibold">{signal.entry_price}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Take Profit</div>
                        <div className="font-semibold text-green-600">{signal.take_profit}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Stop Loss</div>
                        <div className="font-semibold text-red-600">{signal.stop_loss}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <select
                        value={signal.status}
                        onChange={(e) => updateStatus(signal.id, e.target.value as any, signal.result)}
                        className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <select
                        value={signal.result}
                        onChange={(e) => updateStatus(signal.id, signal.status, e.target.value as any)}
                        className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="profit">Profit</option>
                        <option value="loss">Loss</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <Edit className="h-5 w-5 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(signal.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                    >
                      <Trash2 className="h-5 w-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default AdminSignals
