import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const Portfolio = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'E-Commerce Platform',
      client: 'Retail Client',
      description: 'A high-performance e-commerce platform built with React and Next.js, featuring AI-powered product recommendations and seamless payment integration. Increased conversion rates by 45%.',
    },
    {
      title: 'Healthcare Mobile App',
      client: 'Healthcare Provider',
      description: 'Native iOS and Android app for patient management with telemedicine capabilities, appointment scheduling, and secure health records. Serves over 100K active users.',
    },
    {
      title: 'AI-Powered Analytics Dashboard',
      client: 'Enterprise Client',
      description: 'Custom AI solution for real-time business analytics with machine learning models for predictive insights. Reduced decision-making time by 60%.',
    },
    {
      title: 'FinTech Web Application',
      client: 'Financial Services',
      description: 'Secure financial platform with advanced encryption, real-time transactions, and comprehensive reporting. Built with React and cloud infrastructure.',
    },
    {
      title: 'SaaS Product Suite',
      client: 'Tech Startup',
      description: 'Complete SaaS platform with multi-tenant architecture, API integrations, and automated workflows. Scalable cloud infrastructure supporting millions of requests.',
    },
    {
      title: 'IoT Management Platform',
      client: 'Manufacturing',
      description: 'Cloud-based IoT platform for device management, real-time monitoring, and predictive maintenance using AI and machine learning algorithms.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="work" ref={ref} className="section-padding bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1]">
            <span className="gradient-text">Work</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-0"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ x: 10 }}
              className="group relative overflow-hidden border-b border-gray-800/50 hover:border-gray-700 transition-all duration-300 cursor-pointer"
            >
              <div className="p-8 md:p-12">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-sm text-gray-400 font-medium uppercase tracking-wide block mb-2">
                      {project.client}
                    </span>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-6 max-w-3xl">
                  {project.description}
                </p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-white font-medium group-hover:text-gray-300 transition-colors"
                >
                  Explore project
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio

