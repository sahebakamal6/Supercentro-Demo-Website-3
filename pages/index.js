import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Head from 'next/head'
import { Menu, X, ChevronLeft, ChevronRight, Star, ArrowRight, Mail, MessageCircle } from 'lucide-react'
import { towelCategories, companyInfo } from '../lib/towelData'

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

// Responsive Contact Modal Component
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
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-3 sm:p-4 lg:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md lg:max-w-2xl max-h-[95vh] overflow-y-auto transform transition-all duration-300 scale-100">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-start justify-between mb-6 lg:mb-8">
            <div className="flex-1 pr-4">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">Request Quote</h2>
              <p className="text-sm sm:text-base text-gray-600">Get in touch for premium towel inquiries</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 sm:p-3 hover:bg-gray-100 active:bg-gray-200 rounded-full transition-colors flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close modal"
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
                className="flex-1 px-4 sm:px-6 py-3 sm:py-4 border-2 border-gray-300 text-gray-700 rounded-lg sm:rounded-xl font-semibold hover:bg-gray-50 active:bg-gray-100 transition-all duration-300 text-sm sm:text-base min-h-[48px] touch-manipulation"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:shadow-lg active:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base min-h-[48px] touch-manipulation"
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

// Fully Responsive Header Component
const Header = ({ onContactOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Categories', href: '#categories' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
      <div className="container mx-auto max-w-full xl:max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12 py-3 sm:py-4 lg:py-6 flex items-center justify-between">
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
          {navItems.map((item, index) => {
            if (item.href.startsWith('#')) {
              return (
                <button
                  key={index}
                  onClick={() => {
                    const element = document.querySelector(item.href)
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                  }}
                  className="group relative px-4 xl:px-6 py-2.5 xl:py-3 rounded-full text-gray-700 hover:text-blue-600 transition-all duration-300 hover:bg-blue-50"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-base xl:text-lg">{item.icon}</span>
                    <span className="font-medium text-sm xl:text-base">{item.name}</span>
                  </div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-6 xl:group-hover:w-8 transition-all duration-300"></div>
                </button>
              )
            }
            return (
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
            )
          })}
{/* 
          <button
            onClick={onContactOpen}
            className="ml-2 xl:ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 xl:px-6 py-2.5 xl:py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 text-sm xl:text-base"
          >
            <MessageCircle size={16} className="xl:w-5 xl:h-5" />
            <span>Get Quote</span>
          </button> */}
        </nav>

        {/* Mobile/Tablet Menu Button */}
        <button
          className="lg:hidden p-3 sm:p-4 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={22} className="sm:w-6 sm:h-6" /> : <Menu size={22} className="sm:w-6 sm:h-6" />}
        </button>
      </div>

      {/* Mobile/Tablet Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-100">
          <nav className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-2 sm:space-y-4">
            {navItems.map((item, index) => {
              if (item.href.startsWith('#')) {
                return (
                  <button
                    key={index}
                    className="flex items-center space-x-3 p-4 sm:p-5 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors min-h-[56px] touch-manipulation w-full text-left"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      const element = document.querySelector(item.href)
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                    }}
                  >
                    <span className="text-lg sm:text-xl">{item.icon}</span>
                    <span className="font-medium text-gray-700 text-base sm:text-lg">{item.name}</span>
                  </button>
                )
              }
              return (
                <Link
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 p-4 sm:p-5 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors min-h-[56px] touch-manipulation"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-lg sm:text-xl">{item.icon}</span>
                  <span className="font-medium text-gray-700 text-base sm:text-lg">{item.name}</span>
                </Link>
              )
            })}
            <button
              onClick={() => {
                onContactOpen()
                setMobileMenuOpen(false)
              }}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 sm:p-5 rounded-xl font-semibold text-base sm:text-lg min-h-[56px] touch-manipulation active:bg-gradient-to-r active:from-blue-700 active:to-purple-700 transition-all duration-200"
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

// Fully Responsive Hero Section
const HeroWithSlider = ({ onContactOpen }) => {
  const [ref, isVisible] = useScrollReveal()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [touchStartTime, setTouchStartTime] = useState(0)
  const sliderRef = useRef(null)

  // Use CSS-based responsive design instead of JavaScript calculations
  const maxIndex = Math.max(0, towelCategories.length - 1) // Always allow navigation through all items

  // Enhanced touch and mouse interaction handlers
  const handleStartInteraction = (e) => {
    setIsDragging(true)
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    setDragStart(clientX)
    setDragOffset(0)
    setTouchStartTime(Date.now())
  }

  const handleMoveInteraction = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const diff = clientX - dragStart
    setDragOffset(diff)
  }

  const handleEndInteraction = (e) => {
    if (!isDragging) return
    setIsDragging(false)

    const touchEndTime = Date.now()
    const touchDuration = touchEndTime - touchStartTime
    const distance = Math.abs(dragOffset)
    const velocity = distance / touchDuration

    // Determine swipe threshold based on velocity and distance
    const threshold = velocity > 0.5 ? 30 : 80

    // Enhanced logic for swipe detection
    if (distance > threshold) {
      if (dragOffset > 0 && currentIndex > 0) {
        // Swipe right - go to previous slide
        setCurrentIndex(Math.max(0, currentIndex - 1))
      } else if (dragOffset < 0 && currentIndex < maxIndex) {
        // Swipe left - go to next slide
        setCurrentIndex(Math.min(maxIndex, currentIndex + 1))
      }
    }

    setDragOffset(0)
    setTouchStartTime(0)
  }

  // Legacy mouse handlers for backwards compatibility
  const handleMouseDown = handleStartInteraction
  const handleMouseMove = handleMoveInteraction
  const handleMouseUp = handleEndInteraction

  const nextSlide = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1))
  }

  const prevSlide = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1))
  }

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-32 sm:pt-36 lg:pt-40 pb-8 sm:pb-12 lg:pb-20 w-full">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-purple-600/10"></div>

      {/* Responsive floating decorative elements */}
      <div className="absolute top-1/4 left-4 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-4 sm:right-10 w-12 h-12 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-purple-200/30 rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>

      <div ref={ref} className={`container mx-auto max-w-full xl:max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12 text-center relative z-30 mt-24 sm:mt-32 lg:mt-40 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}>
        <div className="mb-8 sm:mb-12 lg:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
            <span className="bg-gradient-to-r from-red-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent block mb-2 sm:mb-4">
              Premium Towels
            </span>
            <span className="text-gray-800 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl block">Collection</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 sm:mb-8 lg:mb-12 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed px-2 sm:px-0">
            Discover our exquisite range of luxury towels crafted with precision by <span className="font-semibold text-blue-600">{companyInfo.owner}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center items-center max-w-sm sm:max-w-lg lg:max-w-xl mx-auto px-2 sm:px-0">
            <button
              onClick={onContactOpen}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full text-sm sm:text-base lg:text-lg font-semibold hover:shadow-2xl active:shadow-lg transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center space-x-2 min-h-[48px] touch-manipulation"
            >
              <MessageCircle size={16} className="sm:w-5 sm:h-5" />
              <span>Request Quote</span>
            </button>
            <button
              onClick={() => {
                const element = document.querySelector('#categories')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              }}
              className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full text-sm sm:text-base lg:text-lg font-semibold hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 active:bg-blue-100 transition-all duration-300 min-h-[48px] touch-manipulation"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>

      {/* Fully Responsive Card Slider */}
      <div className="container mx-auto max-w-full xl:max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12 mt-8 sm:mt-12 lg:mt-16 w-full overflow-hidden">
        <div className="relative w-full">


          <div
            ref={sliderRef}
            className="overflow-hidden cursor-grab active:cursor-grabbing px-0 sm:px-12 lg:px-16"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleStartInteraction}
            onTouchMove={handleMoveInteraction}
            onTouchEnd={handleEndInteraction}
            onTouchCancel={handleEndInteraction}
            style={{ touchAction: 'pan-x' }}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(calc(-${currentIndex * 100}% + ${isDragging ? dragOffset : 0}px))`
              }}
            >
              {towelCategories.map((category, index) => (
                <Link
                  key={category.id}
                  href={`/towels/${category.id}`}
                  className="flex-shrink-0 px-2 sm:px-3 lg:px-4 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4"
                  onClick={(e) => {
                    if (Math.abs(dragOffset) > 10) {
                      e.preventDefault()
                    }
                  }}
                >
                  <div className="group bg-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-3 overflow-hidden border border-gray-100">
                    <div className="relative h-48 sm:h-56 lg:h-64 xl:h-72 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold text-blue-600">
                        {category.gsm} GSM
                      </div>
                    </div>
                    <div className="p-4 sm:p-6 lg:p-8">
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-blue-600 font-semibold bg-blue-50 px-2 sm:px-3 py-1 rounded-full">
                          Premium Quality
                        </span>
                        <ArrowRight
                          size={16}
                          className="sm:w-5 sm:h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Responsive dots indicator */}
          <div className="flex justify-center mt-6 sm:mt-8 lg:mt-12 space-x-1 sm:space-x-2">
            {Array.from({ length: Math.min(8, towelCategories.length) }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`p-2 rounded-full transition-all duration-300 touch-manipulation ${
                  currentIndex === i
                    ? 'scale-125'
                    : 'hover:scale-110'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              >
                <div className={`w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 rounded-full transition-all duration-300 ${
                  currentIndex === i
                    ? 'bg-blue-600 shadow-lg'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Responsive Features Section
const Features = () => {
  const [ref, isVisible] = useScrollReveal()

  const features = [
    {
      title: "Premium Quality",
      description: "Made from the finest materials for lasting comfort and luxury",
      color: "blue"
    },
    {
      title: "Quick Dry",
      description: "Advanced fiber technology for faster drying and convenience",
      color: "green"
    },
    {
      title: "Eco-Friendly",
      description: "Sustainable production with organic materials and processes",
      color: "emerald"
    },
    {
      title: "Easy Care",
      description: "Machine washable with simple care instructions for longevity",
      color: "purple"
    }
  ]

  const colorClasses = {
    blue: "from-blue-50 to-blue-100 border-blue-200",
    green: "from-green-50 to-green-100 border-green-200",
    emerald: "from-emerald-50 to-emerald-100 border-emerald-200",
    purple: "from-purple-50 to-purple-100 border-purple-200"
  }

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="container mx-auto max-w-full xl:max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-4 sm:mb-6 lg:mb-8">Why Choose Our Towels?</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Discover the exceptional features that make our towels the perfect choice for your home and lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`text-center p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border-2 bg-gradient-to-br ${colorClasses[feature.color]} hover:shadow-xl transition-all duration-700 transform hover:-translate-y-1 sm:hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{transitionDelay: `${index * 150 + 400}ms`}}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4 lg:mb-6">{feature.icon}</div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 lg:mb-4">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Responsive Categories Grid
const CategoriesGrid = ({ onContactOpen }) => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="categories" ref={ref} className="py-16 sm:py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto max-w-full xl:max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-4 sm:mb-6 lg:mb-8">Shop by Category</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Find the perfect towels for every need and occasion in our comprehensive collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {towelCategories.slice(0, 12).map((category, index) => (
            <Link
              key={category.id}
              href={`/towels/${category.id}`}
              className={`group cursor-pointer transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{transitionDelay: `${index * 100 + 200}ms`}}
            >
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-1 sm:group-hover:-translate-y-3 bg-white border border-gray-200">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-40 sm:h-48 lg:h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 text-white">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2">{category.name}</h3>
                  <p className="text-gray-200 text-xs sm:text-sm mb-2 sm:mb-4 leading-relaxed">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold bg-white/20 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full">
                      {category.gsm} GSM
                    </span>
                    <div className="flex items-center text-xs sm:text-sm font-medium">
                      View Details <ArrowRight size={12} className="sm:w-4 sm:h-4 ml-1 sm:ml-2 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={onContactOpen}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 sm:px-10 lg:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center space-x-2 sm:space-x-3"
          >
            <MessageCircle size={18} className="sm:w-5 sm:h-5" />
            <span>Get Custom Quote</span>
          </button>
        </div>
      </div>
    </section>
  )
}

// Responsive Contact Section
const ContactSection = ({ onContactOpen }) => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="container mx-auto max-w-6xl px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-4 sm:mb-6 lg:mb-8">Get in Touch</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Ready to experience premium quality? Contact us for inquiries about our towel collection
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* CTA Section */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <div className="flex flex-col justify-center bg-gradient-to-br from-gray-50 to-white p-8 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border border-gray-200">
              <div className="text-center">
                <div className="text-5xl sm:text-6xl lg:text-7xl mb-8 sm:mb-10">📞</div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 sm:mb-8">Ready to Order?</h3>
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-10 sm:mb-12 leading-relaxed max-w-2xl mx-auto">
                  Click below to open our contact form and get a personalized quote for your towel requirements.
                </p>

                <button
                  onClick={onContactOpen}
                  className="w-full max-w-md mx-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 sm:px-10 py-5 sm:py-6 rounded-xl sm:rounded-2xl text-xl sm:text-2xl font-semibold hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3 sm:space-x-4"
                >
                  <MessageCircle size={24} className="sm:w-7 sm:h-7" />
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
            <li><button onClick={() => {
              const element = document.querySelector('#categories')
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }} className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg text-left">Categories</button></li>
            <li><button onClick={() => {
              const element = document.querySelector('#contact')
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }} className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg text-left">Contact</button></li>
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

// Main Home Page Component
export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const handleContactSubmit = (formData) => {
    alert('Thank you for your inquiry! We will get back to you soon.')
    console.log('Form submitted:', formData)
  }

  // Prevent zoom on double tap for better mobile UX
  useEffect(() => {
    let lastTouchEnd = 0
    const preventZoom = (e) => {
      const now = new Date().getTime()
      if (now - lastTouchEnd <= 300) {
        e.preventDefault()
      }
      lastTouchEnd = now
    }

    document.addEventListener('touchend', preventZoom, { passive: false })
    return () => document.removeEventListener('touchend', preventZoom)
  }, [])

  return (
    <>
      <Head>
        <title>Supercentro Casanova - Premium Towel Collection</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="description" content="Premium towel manufacturer and supplier with a commitment to quality, comfort, and sustainability. Discover our exquisite range of luxury towels." />
        <meta name="keywords" content="premium towels, luxury towels, bath towels, spa towels, organic towels" />
      </Head>
      <div className="min-h-screen overflow-x-hidden w-full">
        <Header onContactOpen={() => setIsContactModalOpen(true)} />
        <HeroWithSlider onContactOpen={() => setIsContactModalOpen(true)} />
        <Features />
        <CategoriesGrid onContactOpen={() => setIsContactModalOpen(true)} />
        <ContactSection onContactOpen={() => setIsContactModalOpen(true)} />
        <Footer />

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          onSubmit={handleContactSubmit}
        />
      </div>
    </>
  )
}
