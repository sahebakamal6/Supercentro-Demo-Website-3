import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, Award, Users, Globe, Leaf, Heart, Star, Mail, Menu, X, MessageCircle, Building2, Factory, MapPin, Phone, Map } from 'lucide-react'
import { companyInfo } from '../lib/towelData'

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

// Enhanced Responsive Header Component
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about', active: true },
    { name: 'Categories', href: '/#categories' },
    { name: 'Contact', href: '/#contact' }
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

        {/* Enhanced Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className={`group relative px-4 xl:px-6 py-2.5 xl:py-3 rounded-full transition-all duration-300 ${
                item.active
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className="text-base xl:text-lg">{item.icon}</span>
                <span className="font-medium text-sm xl:text-base">{item.name}</span>
              </div>
              <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                item.active ? 'w-6 xl:w-8' : 'w-0 group-hover:w-6 xl:group-hover:w-8'
              }`}></div>
            </Link>
          ))}

          {/* <Link
            href="/#contact"
            className="ml-2 xl:ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 xl:px-6 py-2.5 xl:py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 text-sm xl:text-base"
          >
            <MessageCircle size={16} className="xl:w-5 xl:h-5" />
            <span>Get Quote</span>
          </Link> */}
        </nav>

        {/* Mobile/Tablet Menu Button */}
        <button
          className="lg:hidden p-2 sm:p-3 rounded-full hover:bg-gray-100 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
        </button>
      </div>

      {/* Enhanced Mobile/Tablet Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-100">
          <nav className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-2 sm:space-y-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`flex items-center space-x-3 p-3 sm:p-4 rounded-xl transition-colors ${
                  item.active ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg sm:text-xl">{item.icon}</span>
                <span className="font-medium text-base sm:text-lg">{item.name}</span>
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 sm:p-4 rounded-xl font-semibold text-base sm:text-lg"
            >
              <MessageCircle size={18} className="sm:w-5 sm:h-5" />
              <span>Get Quote</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

// Responsive Hero Section
const AboutHero = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20 lg:pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-purple-600/10"></div>

      {/* Responsive floating decorative elements */}
      <div className="absolute top-1/4 left-4 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-4 sm:right-10 w-12 h-12 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-purple-200/30 rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>

      <div ref={ref} className={`container mx-auto max-w-6xl px-3 sm:px-4 lg:px-6 xl:px-8 text-center relative z-20 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}>
        {/* Responsive Back Button */}
        <div className="mb-6 sm:mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors text-sm sm:text-base">
            <ArrowLeft size={16} className="sm:w-5 sm:h-5 mr-2" />
            Back to Home
          </Link>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
          <span className="bg-gradient-to-r from-red-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">
            About Us
          </span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 sm:mb-8 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
          Discover the story behind our premium towel collection and our commitment to excellence
        </p>
      </div>
    </section>
  )
}

// Responsive Company Story Section
const StorySection = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="container mx-auto max-w-full xl:max-w-6xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto">
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">Our Story</h2>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
              {companyInfo.story}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-blue-50 p-4 sm:p-6 rounded-lg sm:rounded-xl">
                <Globe className="text-blue-600 mb-2 sm:mb-3" size={24} />
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base">Global Reach</h3>
                <p className="text-xs sm:text-sm text-gray-600">Serving customers worldwide</p>
              </div>
              <div className="bg-green-50 p-4 sm:p-6 rounded-lg sm:rounded-xl">
                <Award className="text-green-600 mb-2 sm:mb-3" size={24} />
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base">Premium Quality</h3>
                <p className="text-xs sm:text-sm text-gray-600">Uncompromising standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Responsive Owner Information Section
const OwnerSection = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto max-w-full xl:max-w-6xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Meet Our Founder</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            The visionary behind our premium towel collection
          </p>
        </div>

        <div className={`bg-white rounded-xl sm:rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 max-w-4xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-4">{companyInfo.owner}</h3>
            <p className="text-blue-600 font-semibold mb-6 sm:mb-8 text-lg sm:text-xl">Founder & CEO</p>
            <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-10 max-w-3xl mx-auto">
              With over two decades of experience in the textile industry, {companyInfo.owner} founded {companyInfo.name}
              with a vision to create the world's finest towels. His commitment to quality and innovation has established
              our company as a leader in premium textile manufacturing.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <Star className="text-yellow-500 mx-auto mb-2" size={24} />
                <span className="text-gray-700 text-sm sm:text-base font-medium block">20+ Years</span>
                <span className="text-gray-600 text-xs sm:text-sm">Experience</span>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-xl">
                <Heart className="text-red-500 mx-auto mb-2" size={24} />
                <span className="text-gray-700 text-sm sm:text-base font-medium block">Passion</span>
                <span className="text-gray-600 text-xs sm:text-sm">for Quality</span>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <Globe className="text-blue-500 mx-auto mb-2" size={24} />
                <span className="text-gray-700 text-sm sm:text-base font-medium block">Global</span>
                <span className="text-gray-600 text-xs sm:text-sm">Vision</span>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <Leaf className="text-green-500 mx-auto mb-2" size={24} />
                <span className="text-gray-700 text-sm sm:text-base font-medium block">Sustainability</span>
                <span className="text-gray-600 text-xs sm:text-sm">Focus</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Responsive Values Section
const ValuesSection = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="container mx-auto max-w-full xl:max-w-6xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Our Values</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {companyInfo.values.map((value, index) => {
            const [title, description] = value.split(': ')
            return (
              <div
                key={index}
                className={`bg-gradient-to-br from-gray-50 to-gray-100 p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{transitionDelay: `${index * 200}ms`}}
              >
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">{title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// New Office Details Section
const OfficeSection = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Our Global Offices</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Connecting the world through premium towel manufacturing and distribution
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {companyInfo.offices.map((office, index) => (
            <div
              key={index}
              className={`bg-white p-6 sm:p-8 lg:p-10 rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{transitionDelay: `${index * 300 + 200}ms`}}
            >
              <div className="text-center mb-6 sm:mb-8">
                <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">{office.flag}</div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">{office.name}</h3>
                <span className={`inline-block text-sm sm:text-base px-4 py-2 rounded-full font-semibold ${
                  office.type === 'Head Office'
                    ? 'text-blue-600 bg-blue-100'
                    : 'text-green-600 bg-green-100'
                }`}>
                  {office.type}
                </span>
              </div>

              <p className="text-gray-600 text-center mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
                {office.description}
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <Phone className="text-blue-600" size={20} />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">Phone</p>
                    <p className="text-gray-600 text-sm sm:text-base break-all">{office.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <Mail className="text-blue-600" size={20} />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">Email</p>
                    <p className="text-gray-600 text-sm sm:text-base break-all">{office.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <MapPin className="text-blue-600" size={20} />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">Address</p>
                    <p className="text-gray-600 text-sm sm:text-base break-all">{office.address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
                <a
                  href={`mailto:${office.email}`}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg sm:rounded-xl text-white font-semibold hover:shadow-lg transition-all duration-300 text-sm sm:text-base ${
                    office.type === 'Head Office'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700'
                      : 'bg-gradient-to-r from-green-600 to-green-700'
                  }`}
                >
                  <MessageCircle size={18} />
                  <span>Contact Office</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Responsive Production Process Section
const ProcessSection = () => {
  const [ref, isVisible] = useScrollReveal()

  const processes = [
    {
      step: "01",
      title: "Material Selection",
      description: "We carefully source the finest cotton and organic fibers from trusted suppliers worldwide."
    },
    {
      step: "02",
      title: "Precision Weaving",
      description: "Our state-of-the-art looms create the perfect fabric structure for optimal absorbency and softness."
    },
    {
      step: "03",
      title: "Quality Treatment",
      description: "Each towel undergoes specialized treatments to enhance durability and maintain softness."
    },
    {
      step: "04",
      title: "Final Inspection",
      description: "Every towel is meticulously inspected to ensure it meets our premium quality standards."
    }
  ]

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto max-w-full xl:max-w-6xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">How Our Towels Are Made</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Discover the meticulous process behind every premium towel
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {processes.map((process, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{transitionDelay: `${index * 200}ms`}}
            >
              <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 sm:hover:-translate-y-2">
                <div className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4">{process.icon}</div>
                <div className="text-blue-600 font-bold text-base sm:text-lg mb-2 sm:mb-3">Step {process.step}</div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">{process.title}</h3>
                <p className="text-gray-600 leading-relaxed text-xs sm:text-sm lg:text-base">{process.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Responsive Sustainability Section
const SustainabilitySection = () => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="container mx-auto max-w-full xl:max-w-6xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 sm:mb-8">Our Commitment to Sustainability</h2>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-12">
              {companyInfo.sustainability}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="flex flex-col items-center space-y-3">
                <Leaf className="text-green-600" size={32} />
                <span className="text-gray-700 text-sm sm:text-base font-medium">Organic material sourcing</span>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <Globe className="text-blue-600" size={32} />
                <span className="text-gray-700 text-sm sm:text-base font-medium">Eco-friendly production processes</span>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <Heart className="text-red-600" size={32} />
                <span className="text-gray-700 text-sm sm:text-base font-medium">Fair trade partnerships</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Responsive Contact Section
const ContactSection = () => {
  const [ref, isVisible] = useScrollReveal()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', phone: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto max-w-4xl px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Get in Touch</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Have questions about our story or products? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
          }`}>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm sm:text-base"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-sm sm:text-base"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
          }`}>
            <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Contact Information</h3>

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

// Main About Page Component
export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutHero />
      <StorySection />
      <OwnerSection />
      <ValuesSection />
      <OfficeSection />
      <ProcessSection />
      <SustainabilitySection />
      <ContactSection />
      <Footer />
    </div>
  )
}
