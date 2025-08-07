import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { ArrowLeft, Star, Shield, Droplets, Clock, Leaf, Mail, Menu, X, MessageCircle } from 'lucide-react'
import { towelCategories, companyInfo } from '../../lib/towelData'

// Custom hook for scroll animations
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}

// Contact Modal Component
const ContactModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ name: '', phone: '', email: '', message: '' })
    onClose()
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-3 sm:p-4 lg:p-6">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md lg:max-w-2xl max-h-[95vh] overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-start justify-between mb-6 lg:mb-8">
            <div className="flex-1 pr-4">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">Request Quote</h2>
              <p className="text-sm sm:text-base text-gray-600">Get in touch for premium towel inquiries</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
            >
              <X size={20} className="sm:w-6 sm:h-6 text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                placeholder="Enter your email address"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-sm sm:text-base"
                placeholder="Tell us about your towel requirements..."
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 border-2 border-gray-300 text-gray-700 rounded-lg sm:rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base"
              >
                Send Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Enhanced Responsive Header Component
const Header = ({ onContactOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'About Us', href: '/about', icon: '👥' },
    { name: 'Categories', href: '/#categories', icon: '📂' },
    { name: 'Contact', href: '/#contact', icon: '📞' }
  ]

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
      <div className="container mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 xl:px-8 py-3 sm:py-4 lg:py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4 group">
          <div className="relative p-1.5 sm:p-2 group-hover:scale-105 transition-transform">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fdb07ba31b97d4bb9a40184320b007913%2F0b159a1bc17c4bd0adda6be60de95fb8?format=webp&width=800"
              alt="Supercentro Casanova Logo"
              width={28}
              height={28}
              className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 object-contain"
            />
          </div>
          <div>
            <div className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 tracking-tight">Supercentro</div>
            <div className="text-xs sm:text-sm font-bold bg-gradient-to-r from-red-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">
              CASANOVA
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group relative px-4 xl:px-6 py-2.5 xl:py-3 rounded-full text-gray-700 hover:text-blue-600 transition-all duration-300 hover:bg-blue-50"
            >
              <div className="flex items-center space-x-2">
                <span className="text-base xl:text-lg">{item.icon}</span>
                <span className="font-medium text-sm xl:text-base">{item.name}</span>
              </div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-6 xl:group-hover:w-8 transition-all duration-300"></div>
            </Link>
          ))}

          <button
            onClick={onContactOpen}
            className="ml-2 xl:ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 xl:px-6 py-2.5 xl:py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 text-sm xl:text-base"
          >
            <MessageCircle size={16} className="xl:w-5 xl:h-5" />
            <span>Get Quote</span>
          </button>
        </nav>

        {/* Mobile/Tablet Menu Button */}
        <button
          className="lg:hidden p-2 sm:p-3 rounded-full hover:bg-gray-100 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
        </button>
      </div>

      {/* Mobile/Tablet Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-100">
          <nav className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-2 sm:space-y-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="flex items-center space-x-3 p-3 sm:p-4 rounded-xl hover:bg-gray-50 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg sm:text-xl">{item.icon}</span>
                <span className="font-medium text-gray-700 text-base sm:text-lg">{item.name}</span>
              </Link>
            ))}
            <button
              onClick={() => {
                onContactOpen()
                setMobileMenuOpen(false)
              }}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 sm:p-4 rounded-xl font-semibold text-base sm:text-lg"
            >
              <MessageCircle size={18} className="sm:w-5 sm:h-5" />
              <span>Get Quote</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}

// Responsive Contact Section
const ContactSection = ({ onContactOpen }) => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto max-w-4xl px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Contact Us</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Get in touch with us for inquiries about our premium towel collection
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
          }`}>
            <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Get in Touch</h3>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <Mail className="text-blue-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Email</p>
                    <p className="text-gray-600 text-sm sm:text-base break-all">{companyInfo.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
          }`}>
            <div className="h-full flex flex-col justify-center bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">📞</div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Ready to Order?</h3>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  Click below to open our contact form and get a personalized quote.
                </p>

                <button
                  onClick={onContactOpen}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2 text-sm sm:text-base"
                >
                  <MessageCircle size={18} className="sm:w-5 sm:h-5" />
                  <span>Open Contact Form</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Responsive Footer
const Footer = () => (
  <footer className="bg-gray-900 text-white py-12 sm:py-16 lg:py-20">
    <div className="container mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 xl:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
        <div className="lg:col-span-2">
          <div className="flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fdb07ba31b97d4bb9a40184320b007913%2F0b159a1bc17c4bd0adda6be60de95fb8?format=webp&width=800"
              alt="Supercentro Casanova Logo"
              width={32}
              height={32}
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
            />
            <div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold">Supercentro</div>
              <div className="text-sm sm:text-base lg:text-lg font-bold bg-gradient-to-r from-red-400 via-blue-400 to-yellow-400 bg-clip-text text-transparent">
                CASANOVA
              </div>
            </div>
          </div>
          <p className="text-gray-400 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed">
            {companyInfo.description}
          </p>
          <div className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
            <p className="flex items-center space-x-2 sm:space-x-3">
              <Mail size={16} className="sm:w-5 sm:h-5" />
              <span className="break-all">{companyInfo.email}</span>
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg sm:text-xl mb-4 sm:mb-6">Quick Links</h4>
          <ul className="space-y-3 sm:space-y-4 text-gray-400">
            <li><Link href="/" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">About Us</Link></li>
            <li><a href="/#categories" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Categories</a></li>
            <li><a href="/#contact" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg sm:text-xl mb-4 sm:mb-6">Popular Categories</h4>
          <ul className="space-y-3 sm:space-y-4 text-gray-400">
            <li><Link href="/towels/bath-towels" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Bath Towels</Link></li>
            <li><Link href="/towels/luxury-towels" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Luxury Towels</Link></li>
            <li><Link href="/towels/organic-towels" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Organic Towels</Link></li>
            <li><Link href="/towels/spa-towels" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Spa Towels</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 sm:mt-16 pt-8 sm:pt-12 text-center text-gray-400">
        <p className="text-sm sm:text-base lg:text-lg">&copy; 2024 {companyInfo.name} by {companyInfo.owner}. All rights reserved.</p>
      </div>
    </div>
  </footer>
)

// Main Towel Detail Page Component
export default function TowelDetail() {
  const router = useRouter()
  const { category } = router.query
  const [ref, isVisible] = useScrollReveal()
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const towel = towelCategories.find(t => t.id === category)

  const handleContactSubmit = (formData) => {
    alert('Thank you for your inquiry! We will get back to you soon.')
    console.log('Form submitted:', formData)
  }

  if (!towel) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Towel Category Not Found</h1>
          <Link href="/" className="text-blue-600 hover:underline text-sm sm:text-base">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header onContactOpen={() => setIsContactModalOpen(true)} />

      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 lg:pt-24">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={towel.bgImage}
            alt={towel.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm"></div>
        </div>

        {/* Content */}
        <div ref={ref} className="relative z-20 container mx-auto max-w-6xl px-3 sm:px-4 lg:px-6 xl:px-8">
          {/* Back Button */}
          <div className={`mb-6 sm:mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors text-sm sm:text-base">
              <ArrowLeft size={16} className="sm:w-5 sm:h-5 mr-2" />
              Back to Home
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Product Image */}
            <div className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}>
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={towel.image}
                  alt={towel.name}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-blue-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                  {towel.gsm} GSM
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-3 sm:mb-4">
                {towel.name}
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
                {towel.description}
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="flex items-center space-x-2 sm:space-x-3 bg-blue-50 p-3 sm:p-4 rounded-lg">
                  <Shield className="text-blue-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Premium Quality</p>
                    <p className="text-xs sm:text-sm text-gray-600">{towel.gsm} GSM</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 sm:space-x-3 bg-green-50 p-3 sm:p-4 rounded-lg">
                  <Droplets className="text-green-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Absorbency</p>
                    <p className="text-xs sm:text-sm text-gray-600">{towel.absorbency}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 sm:space-x-3 bg-purple-50 p-3 sm:p-4 rounded-lg">
                  <Clock className="text-purple-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Care</p>
                    <p className="text-xs sm:text-sm text-gray-600">Easy Maintenance</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 sm:space-x-3 bg-yellow-50 p-3 sm:p-4 rounded-lg">
                  <Leaf className="text-yellow-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">Eco-Friendly</p>
                    <p className="text-xs sm:text-sm text-gray-600">Sustainable</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsContactModalOpen(true)}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <MessageCircle size={18} className="sm:w-5 sm:h-5" />
                <span>Request Quote</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Specifications */}
      <section className="py-16 sm:py-20 lg:py-32 bg-white">
        <div className="container mx-auto max-w-6xl px-3 sm:px-4 lg:px-6 xl:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-8 sm:mb-12 text-center">
            Product Specifications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Materials & Quality</h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm sm:text-base">Material:</span>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{towel.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm sm:text-base">GSM:</span>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{towel.gsm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm sm:text-base">Weight:</span>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{towel.weight}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Dimensions & Performance</h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm sm:text-base">Dimensions:</span>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{towel.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm sm:text-base">Absorbency:</span>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{towel.absorbency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm sm:text-base">Uses:</span>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{towel.uses}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl md:col-span-2 lg:col-span-1">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Care & Packaging</h3>
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <span className="text-gray-600 text-sm sm:text-base">Care Instructions:</span>
                  <p className="font-medium text-gray-800 mt-1 text-sm sm:text-base">{towel.careInstructions}</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm sm:text-base">Pack Info:</span>
                  <p className="font-medium text-gray-800 mt-1 text-sm sm:text-base">{towel.packInfo}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Categories */}
      <section className="py-16 sm:py-20 lg:py-32 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 xl:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-8 sm:mb-12 text-center">
            Explore Other Categories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {towelCategories
              .filter(cat => cat.id !== towel.id)
              .slice(0, 4)
              .map((category, index) => (
                <Link
                  key={category.id}
                  href={`/towels/${category.id}`}
                  className="group"
                >
                  <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 sm:hover:-translate-y-2">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="p-4 sm:p-6">
                      <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <ContactSection onContactOpen={() => setIsContactModalOpen(true)} />
      <Footer />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onSubmit={handleContactSubmit}
      />
    </div>
  )
}

// Generate static paths for all towel categories
export async function getStaticPaths() {
  const paths = towelCategories.map((towel) => ({
    params: { category: towel.id }
  }))

  return {
    paths,
    fallback: false
  }
}

// Generate static props for each towel category
export async function getStaticProps({ params }) {
  return {
    props: {
      category: params.category
    }
  }
}
