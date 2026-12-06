import React from 'react'
import { motion } from 'framer-motion'
import { Layers, Code2, Heart, Github, Star } from 'lucide-react'
import { algorithmData } from '../../data/algorithmData'

const GlobalReachSection: React.FC = () => {
  // Facts derived from the app itself, so they never go stale
  const algorithms = Object.values(algorithmData)
  const languageCount = new Set(algorithms.flatMap(a => Object.keys(a.codeExamples))).size

  const stats = [
    {
      icon: Layers,
      value: `${algorithms.length}`,
      label: 'Sorting Algorithms',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Code2,
      value: `${languageCount}`,
      label: 'Code Languages',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Heart,
      value: '100%',
      label: 'Free to Use',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Github,
      value: 'MIT',
      label: 'Open Source',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  const testimonials = [
    {
      name: 'Be the First!',
      role: 'Share Your Feedback',
      location: 'Worldwide 🌍',
      text: 'Love using AlgoVisualizer Pro? Be one of the first to share your experience and help others discover this tool!',
      rating: 5
    },
    {
      name: 'Your Name Here',
      role: 'Student / Developer / Teacher',
      location: 'Your Country',
      text: 'Have you found AlgoVisualizer Pro helpful? We\'d love to feature your testimonial here!',
      rating: 5
    },
    {
      name: 'Help Us Grow',
      role: 'Community Member',
      location: 'Global 🌎',
      text: 'Used the visualizer to ace your exam? Share your success story with us!',
      rating: 5
    },
    {
      name: 'Share Your Story',
      role: 'AlgoVisualizer User',
      location: 'Anywhere',
      text: 'Your feedback helps us improve and reach more learners. Drop us a message!',
      rating: 5
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Helping Learners Worldwide 🌍
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Join students and professionals from around the globe
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 text-center"
              >
                <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white text-center mb-2">
            Share Your Experience
          </h3>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-8">
            Help us build a community of learners - your feedback matters!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-sm mb-4 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                <div className="font-semibold text-slate-900 dark:text-white">
                  {testimonial.name}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {testimonial.role}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                  {testimonial.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Join Our Growing Community!
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Help us reach more learners by sharing AlgoVisualizer Pro
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://twitter.com/intent/tweet?text=Check%20out%20AlgoVisualizer%20Pro%20-%20Interactive%20Algorithm%20Visualizations!&url=https://algovisualizer-pro.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Share on Twitter
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/sharing/share-offsite/?url=https://algovisualizer-pro.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Share on LinkedIn
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default GlobalReachSection
