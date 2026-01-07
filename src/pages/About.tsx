import { Target, Eye, Award, TrendingUp } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="bg-gradient-to-br from-blue-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">About FIWOPTION</h1>
            <p className="text-xl text-gray-600">
              Free, Independent, Wealthy - Your pathway to financial freedom through expert trading solutions
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-4">
                FIWOPTION is a leading forex and crypto trading service provider dedicated to helping 
                individuals achieve financial freedom through the world's largest financial markets.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                With cutting-edge technology, expert trade signals, and advanced trading bots, we empower 
                our clients to grow their portfolios with minimal effort. Whether you're a beginner or an 
                experienced trader, FIWOPTION is your trusted partner for success in forex and cryptocurrency trading.
              </p>
              <p className="text-lg text-gray-600">
                Our mission is to democratize access to professional trading tools and strategies, making 
                it possible for anyone to participate in and profit from global financial markets.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="card bg-gradient-to-br from-primary-50 to-primary-100">
                <div className="text-4xl font-bold text-primary-600 mb-2">10k+</div>
                <div className="text-gray-700 font-medium">Active Traders</div>
              </div>
              <div className="card bg-gradient-to-br from-secondary-50 to-secondary-100">
                <div className="text-4xl font-bold text-secondary-600 mb-2">95%</div>
                <div className="text-gray-700 font-medium">Success Rate</div>
              </div>
              <div className="card bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-4xl font-bold text-green-600 mb-2">$50M+</div>
                <div className="text-gray-700 font-medium">Trading Volume</div>
              </div>
              <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-gray-700 font-medium">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mission</h3>
              <p className="text-gray-600">
                Empower traders worldwide with professional tools and expert guidance
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Vision</h3>
              <p className="text-gray-600">
                Become the world's most trusted trading platform for financial freedom
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600">
                Deliver exceptional results through cutting-edge technology and expertise
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Growth</h3>
              <p className="text-gray-600">
                Continuous improvement and innovation in trading solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default About
