import { X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const sections = [
  { id: 'work', label: 'Work', gradient: 'from-pink-400 via-rose-400 to-orange-300' },
  { id: 'services', label: 'Services', gradient: 'from-lime-300 via-emerald-300 to-sky-300' },
  { id: 'about', label: 'About', gradient: 'from-purple-400 via-violet-400 to-indigo-300' },
  { id: 'contact', label: 'Contact', gradient: 'from-amber-300 via-orange-300 to-pink-400' },
]

const budgets = ['< $10K', '$10K – $25K', '$25K – $50K', '$50K+']

const StartProjectModal = ({ open, onClose, onNavigate }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-6xl max-h-[90vh] bg-[#050505]/95 border border-white/10 rounded-[30px] shadow-2xl shadow-black/60 overflow-hidden flex flex-col lg:flex-row overflow-y-auto"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full border border-white/40 text-white transition-all hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.35)]"
              onClick={onClose}
              aria-label="Close start project modal"
            >
              <X strokeWidth={2} />
            </button>

            <div className="p-8 lg:p-12 flex-1 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col gap-10">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">Explore</p>
                <h3 className="text-4xl sm:text-5xl font-['Playfair_Display'] font-bold text-white">
                  Navigate the experience
                </h3>
              </div>
              <div className="space-y-6">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      onClose()
                      onNavigate(section.id)
                    }}
                    className="group relative block text-left text-4xl sm:text-5xl font-black uppercase tracking-tight text-white/70 transition-all duration-300 hover:tracking-[0.08em]"
                  >
                    <span
                      className={`relative inline-block transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${section.gradient}`}
                    >
                      {section.label}
                    </span>
                    <span
                      className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 blur-2xl bg-gradient-to-r ${section.gradient}`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
              <div className="text-gray-500 text-sm uppercase tracking-[0.3em] pt-6 border-t border-white/5">
              </div>
            </div>

            <div className="p-8 lg:p-12 flex-1">
              <h3 className="text-4xl font-['Playfair_Display'] font-bold mb-4 text-white">
                <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 text-transparent bg-clip-text inline-block">
                  Let’s get started
                </span>
              </h3>
              <p className="text-gray-400 text-base mb-8">
                Share a few details and we’ll craft a roadmap tailored to your goals.
              </p>

              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Full name"
                  className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Company website"
                  className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
                />
                <select className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none">
                  <option value="" disabled selected hidden>
                    Estimated budget (USD)
                  </option>
                  {budgets.map((budget) => (
                    <option key={budget} className="text-black">
                      {budget}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="What’s your vision for this project?"
                  className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none resize-none h-32"
                />
                <button
                  type="button"
                  className="mt-2 flex items-center justify-center gap-2 bg-white text-black font-semibold rounded-full px-6 py-3 hover:bg-gray-100 transition-colors"
                >
                  Submit
                  <ArrowRight className="text-black" size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default StartProjectModal


