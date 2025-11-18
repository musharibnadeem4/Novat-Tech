import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Users, Award, TrendingUp, Code, Rocket } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Code, value: '1000+', label: 'Projects Completed' },
    { icon: Award, value: '10+', label: 'Years Experience' },
    { icon: TrendingUp, value: '98%', label: 'Client Satisfaction' },
  ]

  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We stay ahead of the curve by embracing cutting-edge technologies and innovative solutions that drive real business value.',
    },
    {
      icon: Rocket,
      title: 'Quality Excellence',
      description: 'Every project is delivered with meticulous attention to detail, ensuring robust, scalable, and maintainable solutions.',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our priority. We work closely with clients to understand their needs and deliver solutions that exceed expectations.',
    },
  ]

  return (
    <section id="about" ref={ref} className="section-padding bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="gradient-text">About Us</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
            Transforming businesses through innovative technology solutions
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-white mb-4">
                  <Icon size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
        >
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Story
            </h3>
            <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
              NOVATECH was founded with a vision to bridge the gap between cutting-edge technology and business success. We believe that every company, regardless of size, deserves access to world-class tech solutions.
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
              Over the years, we've helped hundreds of businesses transform their digital presence, streamline operations, and achieve their goals through innovative web applications, mobile solutions, and AI-powered systems.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Our team of expert developers, designers, and strategists work together to deliver solutions that are not just functional, but transformative.
            </p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Mission
            </h3>
            <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
              To empower businesses with technology that drives growth, innovation, and competitive advantage. We're committed to delivering exceptional results that make a real difference.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              We combine technical expertise with business acumen to create solutions that are both powerful and practical, helping our clients stay ahead in an ever-evolving digital landscape.
            </p>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="glow-border rounded-lg transition-all duration-300 group"
                >
                  <div className="glow-border-inner p-8 rounded-lg border border-gray-800/50 group-hover:border-gray-700">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all">
                      <Icon className="text-white" size={28} />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-4">
                      {value.title}
                    </h4>
                    <p className="text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how NOVATECH can help you achieve your technology goals.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const contactSection = document.getElementById('contact')
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="px-8 py-4 bg-white text-[#0a0a0a] text-lg font-medium rounded-lg hover:bg-gray-100 transition-all"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default About

