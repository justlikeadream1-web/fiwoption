import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, BarChart3, Bell, DollarSign } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface TradingSignal {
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

const Dashboard = () => {
  const { user, profile } = useAuth()
  const [signals, setSignals] = useState<TradingSignal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSignals()
  }, [])

  const fetchSignals = async () => {
    try {
      const { data, error } = await supabase
        .from('trading_signals')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) throw error
      setSignals(data || [])
    } catch (error) {
      console.error('Error fetching signals:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {profile?.full_name || user?.email}!</h1>
          <p className="text-gray-600 mt-2">Here's your trading overview</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">Portfolio Value</div>
            <div className="text-2xl font-bold text-gray-900">$12,450.00</div>
            <div className="text-sm text-green-600 mt-2">{formatPercentage(8.5)} this month</div>
          </div>

          <div className="card bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">Total Profit</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(2340.50)}</div>
            <div className="text-sm text-green-600 mt-2">+15 winning trades</div>
          </div>

          <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">Active Signals</div>
            <div className="text-2xl font-bold text-gray-900">{signals.length}</div>
            <div className="text-sm text-blue-600 mt-2">Updated just now</div>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                <Bell className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">Membership</div>
            <div className="text-2xl font-bold text-gray-900 capitalize">{profile?.subscription_tier || 'Free'}</div>
            <div className="text-sm text-purple-600 mt-2">Active</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Active Trading Signals</h2>
              
              {loading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
              ) : signals.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No active signals at the moment</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {signals.map((signal) => (
                    <div key={signal.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-gray-900">{signal.asset}</h3>
                          <div className="text-sm text-gray-600">{signal.type.toUpperCase()}</div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          signal.action === 'buy' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {signal.action.toUpperCase()}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600">Entry</div>
                          <div className="font-semibold">{signal.entry_price}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Take Profit</div>
                          <div className="font-semibold text-green-600">{signal.take_profit}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Stop Loss</div>
                          <div className="font-semibold text-red-600">{signal.stop_loss}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Win Rate</span>
                  <span className="font-semibold text-green-600">82%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Trades</span>
                  <span className="font-semibold">45</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Avg. Profit</span>
                  <span className="font-semibold text-green-600">{formatCurrency(156)}</span>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white">
              <h3 className="text-xl font-bold mb-2">Upgrade Your Plan</h3>
              <p className="text-primary-100 mb-4">
                Get access to more signals and advanced features
              </p>
              <button className="btn bg-white text-primary-600 hover:bg-gray-100 w-full">
                View Plans
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Dashboard
