import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, FileText, TrendingUp, DollarSign, ArrowRight } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    activeSignals: 0,
    totalRevenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [users, posts, signals] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
        supabase.from('trading_signals').select('id', { count: 'exact', head: true }).eq('status', 'active'),
      ])

      setStats({
        totalUsers: users.count || 0,
        totalPosts: posts.count || 0,
        activeSignals: signals.count || 0,
        totalRevenue: 45000,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your trading platform</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-1">Total Users</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalUsers}</div>
              </div>

              <div className="card bg-gradient-to-br from-green-50 to-green-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-1">Blog Posts</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalPosts}</div>
              </div>

              <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-1">Active Signals</div>
                <div className="text-2xl font-bold text-gray-900">{stats.activeSignals}</div>
              </div>

              <div className="card bg-gradient-to-br from-primary-50 to-primary-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
                <div className="text-2xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link to="/admin/users" className="card hover:shadow-xl transition-shadow group">
                <Users className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Manage Users</h3>
                <p className="text-gray-600 mb-4">View and manage user accounts and subscriptions</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                  Go to Users <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>

              <Link to="/admin/blog" className="card hover:shadow-xl transition-shadow group">
                <FileText className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Manage Blog</h3>
                <p className="text-gray-600 mb-4">Create, edit, and publish blog posts</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                  Go to Blog <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>

              <Link to="/admin/signals" className="card hover:shadow-xl transition-shadow group">
                <TrendingUp className="h-12 w-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Trading Signals</h3>
                <p className="text-gray-600 mb-4">Manage trading signals for forex and crypto</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                  Go to Signals <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>

              <Link to="/admin/subscriptions" className="card hover:shadow-xl transition-shadow group">
                <DollarSign className="h-12 w-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Subscriptions</h3>
                <p className="text-gray-600 mb-4">Manage user subscriptions and payments</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                  Go to Subscriptions <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Link>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default AdminDashboard
