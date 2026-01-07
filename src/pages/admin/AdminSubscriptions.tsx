import { useState, useEffect } from 'react'
import { DollarSign } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate } from '@/lib/utils'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface Subscription {
  id: string
  user_id: string
  plan: 'basic' | 'premium' | 'vip'
  status: 'active' | 'inactive' | 'cancelled'
  amount: number
  start_date: string
  end_date: string | null
  profiles: {
    email: string
    full_name: string | null
  }
}

const AdminSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeSubscriptions: 0,
    monthlyRevenue: 0,
  })

  useEffect(() => {
    fetchSubscriptions()
  }, [])

  const fetchSubscriptions = async () => {
    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .select(`
          *,
          profiles (
            email,
            full_name
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      
      const subs = data || []
      setSubscriptions(subs)

      const totalRevenue = subs.reduce((sum, sub) => sum + sub.amount, 0)
      const activeCount = subs.filter(sub => sub.status === 'active').length
      const thisMonth = new Date().getMonth()
      const thisYear = new Date().getFullYear()
      const monthlyRevenue = subs
        .filter(sub => {
          const subDate = new Date(sub.created_at)
          return subDate.getMonth() === thisMonth && subDate.getFullYear() === thisYear
        })
        .reduce((sum, sub) => sum + sub.amount, 0)

      setStats({ totalRevenue, activeSubscriptions: activeCount, monthlyRevenue })
    } catch (error) {
      console.error('Error fetching subscriptions:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Subscription Management</h1>
          <p className="text-gray-600 mt-2">Monitor and manage user subscriptions</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-green-50 to-green-100">
            <DollarSign className="h-10 w-10 text-green-600 mb-3" />
            <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
            <div className="text-3xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</div>
          </div>

          <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
            <DollarSign className="h-10 w-10 text-blue-600 mb-3" />
            <div className="text-sm text-gray-600 mb-1">Monthly Revenue</div>
            <div className="text-3xl font-bold text-gray-900">{formatCurrency(stats.monthlyRevenue)}</div>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
            <DollarSign className="h-10 w-10 text-purple-600 mb-3" />
            <div className="text-sm text-gray-600 mb-1">Active Subscriptions</div>
            <div className="text-3xl font-bold text-gray-900">{stats.activeSubscriptions}</div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : subscriptions.length === 0 ? (
          <div className="card text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No subscriptions yet</p>
          </div>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">User</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Plan</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Start Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">End Date</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{sub.profiles?.full_name || 'N/A'}</div>
                        <div className="text-sm text-gray-600">{sub.profiles?.email}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 capitalize">
                        {sub.plan}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-semibold text-gray-900">
                      {formatCurrency(sub.amount)}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          sub.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : sub.status === 'inactive'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {formatDate(sub.start_date)}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {sub.end_date ? formatDate(sub.end_date) : 'Ongoing'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default AdminSubscriptions
