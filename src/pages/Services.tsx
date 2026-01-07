import { Bot, Bell, BarChart3, GraduationCap, Shield, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="bg-gradient-to-br from-blue-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
            <p className="text-xl text-gray-600">
              Comprehensive trading solutions designed to maximize your profits and minimize your effort
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="card bg-gradient-to-br from-primary-50 to-primary-100">
                <Bot className="h-16 w-16 text-primary-600 mb-4" />
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Trading Bots</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    Automated 24/7 trading across forex and crypto markets
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    Advanced AI algorithms for optimal trade execution
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    Customizable risk management and profit targets
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    Real-time performance monitoring and analytics
                  </li>
                </ul>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Automated Trading Bots</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our sophisticated trading bots leverage advanced algorithms and machine learning to execute 
                trades automatically based on market conditions. Sleep peacefully while our bots work around 
                the clock to grow your portfolio.
              </p>
              <Link to="/signup" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Expert Trading Signals</h2>
              <p className="text-lg text-gray-600 mb-6">
                Receive real-time trading signals from our team of expert analysts. Each signal includes 
                entry price, take-profit levels, and stop-loss recommendations to help you make informed 
                trading decisions.
              </p>
              <Link to="/signup" className="btn btn-primary">
                Get Started
              </Link>
            </div>
            <div>
              <div className="card bg-gradient-to-br from-secondary-50 to-secondary-100">
                <Bell className="h-16 w-16 text-secondary-600 mb-4" />
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Trading Signals</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-secondary-600 mr-2">✓</span>
                    Daily forex and crypto signals from expert analysts
                  </li>
                  <li className="flex items-start">
                    <span className="text-secondary-600 mr-2">✓</span>
                    Complete trade setup with entry, TP, and SL levels
                  </li>
                  <li className="flex items-start">
                    <span className="text-secondary-600 mr-2">✓</span>
                    Instant notifications via SMS, email, and app
                  </li>
                  <li className="flex items-start">
                    <span className="text-secondary-600 mr-2">✓</span>
                    Historical performance tracking and win rate stats
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="card bg-gradient-to-br from-green-50 to-green-100">
                <BarChart3 className="h-16 w-16 text-green-600 mb-4" />
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Portfolio Management</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    Professional portfolio allocation and diversification
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    Risk assessment and management strategies
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    Monthly performance reports and analytics
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    Personalized trading strategy development
                  </li>
                </ul>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfolio Management</h2>
              <p className="text-lg text-gray-600 mb-6">
                Let our professional team manage your trading portfolio. We'll handle asset allocation, 
                risk management, and strategic planning to ensure optimal returns on your investments.
              </p>
              <Link to="/signup" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Additional Benefits</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Trading Education</h3>
              <p className="text-gray-600">
                Access comprehensive courses, webinars, and tutorials to enhance your trading skills
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Platform</h3>
              <p className="text-gray-600">
                Bank-level security with encrypted data and secure payment processing
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Round-the-clock customer support from experienced trading professionals
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Choose Your Plan
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Select the perfect plan for your trading needs
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">$49<span className="text-lg text-gray-600">/mo</span></div>
              <ul className="text-left space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-600">5 Trading Signals/Day</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-600">Basic Trading Bot</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-600">Email Support</span>
                </li>
              </ul>
              <Link to="/signup" className="btn btn-outline w-full">
                Get Started
              </Link>
            </div>

            <div className="bg-primary-700 rounded-xl p-8 transform scale-105">
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <div className="text-4xl font-bold text-white mb-4">$99<span className="text-lg text-primary-200">/mo</span></div>
              <ul className="text-left space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-primary-100">Unlimited Signals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-primary-100">Advanced Trading Bot</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-primary-100">24/7 Priority Support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-primary-100">Portfolio Management</span>
                </li>
              </ul>
              <Link to="/signup" className="btn bg-white text-primary-600 hover:bg-gray-100 w-full">
                Get Started
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">VIP</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">$199<span className="text-lg text-gray-600">/mo</span></div>
              <ul className="text-left space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-600">Everything in Premium</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-600">Personal Account Manager</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-600">Custom Trading Strategies</span>
                </li>
              </ul>
              <Link to="/signup" className="btn btn-outline w-full">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Services
