import { Link } from 'react-router-dom'
import { TrendingUp, Shield, Zap, Users, ArrowRight, BarChart3, Bot, Bell, Award } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="relative">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={true}
          loop={true}
          className="hero-swiper"
        >
          <SwiperSlide>
            <div className="bg-gradient-to-br from-blue-50 via-white to-red-50 py-20 lg:py-32">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                      Achieve Financial Freedom Through{' '}
                      <span className="text-primary-600">Forex & Crypto</span> Trading
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      FIWOPTION is your trusted partner for success in forex and cryptocurrency trading. 
                      With cutting-edge technology, expert trade signals, and advanced trading bots, 
                      we empower you to grow your portfolio with minimal effort.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link to="/signup" className="btn btn-primary text-center">
                        Get Started Today <ArrowRight className="inline ml-2 h-5 w-5" />
                      </Link>
                      <Link to="/services" className="btn btn-outline text-center">
                        Explore Services
                      </Link>
                    </div>
                    <div className="mt-8 flex items-center gap-8">
                      <div>
                        <div className="text-3xl font-bold text-gray-900">10k+</div>
                        <div className="text-gray-600">Active Traders</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-gray-900">95%</div>
                        <div className="text-gray-600">Success Rate</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-gray-900">24/7</div>
                        <div className="text-gray-600">Support</div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">EUR/USD</div>
                            <div className="text-2xl font-bold text-green-600">+2.45%</div>
                          </div>
                          <TrendingUp className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">BTC/USD</div>
                            <div className="text-2xl font-bold text-blue-600">+5.78%</div>
                          </div>
                          <BarChart3 className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">ETH/USD</div>
                            <div className="text-2xl font-bold text-purple-600">+3.92%</div>
                          </div>
                          <TrendingUp className="h-8 w-8 text-purple-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20 lg:py-32">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                      <span className="text-secondary-600">AI-Powered</span> Trading Bots
                      <br />Work While You Sleep
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Our advanced algorithmic trading bots analyze market trends 24/7, 
                      executing trades automatically to maximize your profits. No experience needed.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link to="/signup" className="btn bg-secondary-600 text-white hover:bg-secondary-700 text-center">
                        Try Bot Trading <Bot className="inline ml-2 h-5 w-5" />
                      </Link>
                      <Link to="/services" className="btn btn-outline text-center">
                        Learn More
                      </Link>
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-6">
                      <div className="bg-white rounded-lg p-4 shadow-md">
                        <Bot className="h-8 w-8 text-secondary-600 mb-2" />
                        <div className="text-2xl font-bold text-gray-900">100%</div>
                        <div className="text-gray-600">Automated</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-md">
                        <BarChart3 className="h-8 w-8 text-green-600 mb-2" />
                        <div className="text-2xl font-bold text-gray-900">$2M+</div>
                        <div className="text-gray-600">Profits Made</div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Bot Performance</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Daily Returns</div>
                            <div className="text-2xl font-bold text-green-600">+4.2%</div>
                          </div>
                          <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                            Active
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Win Rate</div>
                            <div className="text-2xl font-bold text-blue-600">87.3%</div>
                          </div>
                          <Award className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Trades Today</div>
                            <div className="text-2xl font-bold text-purple-600">142</div>
                          </div>
                          <Zap className="h-8 w-8 text-purple-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20 lg:py-32">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                      Expert <span className="text-green-600">Trade Signals</span>
                      <br />Direct to Your Phone
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Receive real-time trading signals from professional traders with proven track records. 
                      Every signal includes entry point, take profit, and stop loss levels.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link to="/signup" className="btn bg-green-600 text-white hover:bg-green-700 text-center">
                        Get Signals Now <Bell className="inline ml-2 h-5 w-5" />
                      </Link>
                      <Link to="/services" className="btn btn-outline text-center">
                        View Plans
                      </Link>
                    </div>
                    <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-green-100 p-2 rounded-full">
                          <Bell className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Latest Signal</div>
                          <div className="font-semibold text-gray-900">GBP/USD - BUY</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-xs text-gray-600">Entry</div>
                          <div className="font-bold text-gray-900">1.2650</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">TP</div>
                          <div className="font-bold text-green-600">1.2850</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">SL</div>
                          <div className="font-bold text-red-600">1.2550</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Signals Results</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
                          <div>
                            <div className="text-sm font-semibold text-gray-900">EUR/USD</div>
                            <div className="text-xs text-gray-600">Closed 2h ago</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-green-600">+245 pips</div>
                            <div className="text-xs text-green-600">Profit ✓</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
                          <div>
                            <div className="text-sm font-semibold text-gray-900">BTC/USD</div>
                            <div className="text-xs text-gray-600">Closed 5h ago</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-green-600">+$1,240</div>
                            <div className="text-xs text-green-600">Profit ✓</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
                          <div>
                            <div className="text-sm font-semibold text-gray-900">ETH/USD</div>
                            <div className="text-xs text-gray-600">Closed 1d ago</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-green-600">+$892</div>
                            <div className="text-xs text-green-600">Profit ✓</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose FIWOPTION?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide everything you need to succeed in forex and cryptocurrency trading
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card hover:shadow-xl transition-shadow">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Reliable</h3>
              <p className="text-gray-600">
                Bank-level security and encryption to protect your investments and personal data
              </p>
            </div>

            <div className="card hover:shadow-xl transition-shadow">
              <div className="bg-secondary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Execution</h3>
              <p className="text-gray-600">
                Lightning-fast trade execution with minimal latency for optimal results
              </p>
            </div>

            <div className="card hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600">
                24/7 professional support from experienced trading experts
              </p>
            </div>

            <div className="card hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Proven Results</h3>
              <p className="text-gray-600">
                Track record of consistent profits and satisfied clients worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive trading solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card hover:shadow-xl transition-shadow">
              <Bot className="h-12 w-12 text-primary-600 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Trading Bots</h3>
              <p className="text-gray-600 mb-6">
                Automated trading systems that work 24/7 to maximize your profits while you sleep
              </p>
              <Link to="/services" className="text-primary-600 font-semibold hover:text-primary-700">
                Learn More →
              </Link>
            </div>

            <div className="card hover:shadow-xl transition-shadow">
              <Bell className="h-12 w-12 text-secondary-600 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Trade Signals</h3>
              <p className="text-gray-600 mb-6">
                Real-time expert trading signals with entry, take-profit, and stop-loss levels
              </p>
              <Link to="/services" className="text-primary-600 font-semibold hover:text-primary-700">
                Learn More →
              </Link>
            </div>

            <div className="card hover:shadow-xl transition-shadow">
              <BarChart3 className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Portfolio Management</h3>
              <p className="text-gray-600 mb-6">
                Professional portfolio management and risk assessment for optimal returns
              </p>
              <Link to="/services" className="text-primary-600 font-semibold hover:text-primary-700">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Trading Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful traders who trust FIWOPTION for their financial growth
          </p>
          <Link to="/signup" className="btn bg-white text-primary-600 hover:bg-gray-100">
            Create Free Account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
