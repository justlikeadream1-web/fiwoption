import { Link } from 'react-router-dom'
import { TrendingUp, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="h-8 w-8 text-primary-500" />
              <span className="text-2xl font-bold text-white">FIWOPTION</span>
            </div>
            <p className="text-sm mb-4">
              Your trusted partner for success in forex and cryptocurrency trading. Empowering traders to achieve financial freedom.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-500 transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-primary-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-500 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary-500 transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary-500 transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Forex Trading
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Crypto Trading
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Trading Signals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Trading Bots
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary-500 mt-0.5" />
                <span className="text-sm">support@fiwoption.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-primary-500 mt-0.5" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-500 mt-0.5" />
                <span className="text-sm">123 Trading Street, Financial District</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} FIWOPTION. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
