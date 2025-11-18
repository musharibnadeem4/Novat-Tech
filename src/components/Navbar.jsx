import { useState, useEffect } from 'react'
import StartProjectModal from './StartProjectModal'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const sectionOrder = ['home', 'services', 'work', 'about', 'contact']

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const scrollPosition = window.scrollY + window.innerHeight / 3
      let currentSection = 'home'

      sectionOrder.forEach((id) => {
        const element = document.getElementById(id)
        if (element) {
          const offsetTop = element.offsetTop
          if (scrollPosition >= offsetTop) {
            currentSection = id
          }
        }
      })

      setActiveSection((prev) => (prev === currentSection ? prev : currentSection))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home', color: 'bg-pink-300 text-[#0a0a0a]' },
    { id: 'services', label: 'Services', color: 'bg-lime-300 text-[#0a0a0a]' },
    { id: 'work', label: 'Work', color: 'bg-sky-300 text-[#0a0a0a]' },
    { id: 'about', label: 'About', color: 'bg-purple-300 text-[#0a0a0a]' },
    { id: 'contact', label: 'Contact', color: 'bg-orange-300 text-[#0a0a0a]' },
  ]

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -80
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
      setActiveSection(id)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-sm border-b border-gray-800/50' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6 h-auto md:h-20">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center cursor-pointer focus:outline-none order-1"
            onClick={() => scrollToSection('home')}
          >
            <img
              src="/nova-tech-logo.svg"
              alt="Nova Tech logo"
              className="h-20 md:h-24 w-auto object-contain"
            />
          </motion.button>

          {/* Navigation Items */}
          <div className="order-3 md:order-2 flex items-center gap-3 md:gap-6 overflow-x-auto md:overflow-visible whitespace-nowrap w-full md:w-auto pb-1 md:pb-0 justify-center md:justify-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium px-3 md:px-4 py-1.5 rounded-full transition-all duration-300 ${
                  activeSection === item.id
                    ? `${item.color} shadow-lg`
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="order-2 md:order-3 px-4 py-2 bg-white text-[#0a0a0a] text-sm font-medium rounded-lg hover:bg-gray-100 transition-all flex items-center gap-2 self-start md:self-auto whitespace-nowrap"
          >
            Start Project
            <ArrowRight size={16} />
          </motion.button>
        </div>
        </div>
      </motion.nav>
      <StartProjectModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onNavigate={(id) => {
          scrollToSection(id)
          setShowModal(false)
        }}
      />
    </>
  )
}

export default Navbar

