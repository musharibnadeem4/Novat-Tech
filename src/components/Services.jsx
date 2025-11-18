import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Globe, Smartphone, Brain, Code, Zap, Cloud } from 'lucide-react'

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies. From responsive landing pages to complex enterprise solutions, we create high-performance digital experiences.',
      features: ['React & Next.js', 'Responsive Design', 'SEO Optimization', 'Performance Tuning'],
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android. We build intuitive, scalable apps that deliver exceptional user experiences.',
      features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Optimization'],
    },
    {
      icon: Brain,
      title: 'AI Solutions',
      description: 'Leverage the power of artificial intelligence to automate processes, gain insights, and create intelligent applications. From chatbots to machine learning models.',
      features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision', 'AI Integration'],
    },
    {
      icon: Code,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to solve your unique business challenges. We build scalable, maintainable applications that grow with your business.',
      features: ['Custom Development', 'API Integration', 'Cloud Solutions', 'DevOps'],
    },
    {
      icon: Zap,
      title: 'Digital Transformation',
      description: 'Comprehensive digital transformation strategies to modernize your business processes and accelerate growth through technology.',
      features: ['Strategy Consulting', 'Process Automation', 'Cloud Migration', 'Legacy Modernization'],
    },
    {
      icon: Cloud,
      title: 'Cloud Services',
      description: 'Scalable cloud infrastructure and services to power your applications. We help you leverage AWS, Azure, and Google Cloud for optimal performance.',
      features: ['Cloud Architecture', 'Serverless Solutions', 'DevOps & CI/CD', 'Monitoring & Security'],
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
    <section id="services" ref={ref} className="section-padding bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
            Comprehensive tech solutions to power your digital transformation
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glow-border rounded-lg transition-all duration-300 group"
              >
                <div className="glow-border-inner p-8 rounded-lg border border-gray-800/50 hover:border-gray-700">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-500 text-sm flex items-center gap-2">
                        <span className="text-purple-400">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services

