import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Star, Globe, Users, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../Layout/Header'
import Footer from '../Layout/Footer'
// TODO: re-enable once a real Buy Me a Coffee account is set up
// import BuyMeCoffeeButton from '../Common/BuyMeCoffeeButton'

const SupportPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <Heart className="h-16 w-16 text-red-500 mx-auto mb-4" />
            </motion.div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
              Support AlgoVisualizer Pro
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Help keep this educational tool free and accessible for students worldwide
            </p>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-center border border-slate-200 dark:border-slate-700">
              <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-slate-900 dark:text-white">108+</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Users Helped</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-center border border-slate-200 dark:border-slate-700">
              <Globe className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-slate-900 dark:text-white">Global</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Reach & Impact</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-center border border-slate-200 dark:border-slate-700">
              <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-slate-900 dark:text-white">100%</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Free & Open</p>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Why Support?
              </h2>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                AlgoVisualizer Pro is built and maintained by <strong>Raj Roy</strong>, a passionate developer 
                from India dedicated to making algorithm education accessible globally. Every feature, 
                animation, and visualization is crafted with care to help students learn effectively.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-slate-900 dark:text-white flex items-center">
                <Heart className="h-5 w-5 mr-2 text-pink-500" />
                Your Support Helps:
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Keep the platform 100% free for all students</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Add new algorithms and data structures</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Maintain fast, reliable hosting worldwide</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Create more educational content and tutorials</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Cover development and maintenance costs</span>
                </li>
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4 pt-4">
              {/* TODO: re-enable once a real Buy Me a Coffee account is set up */}
              {/* <BuyMeCoffeeButton variant="banner" /> */}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.a
                  href="https://github.com/devKiNGCRiC/dsa-interactive-visualizer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-6 py-3 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Star className="h-5 w-5" />
                  <span>Star on GitHub</span>
                </motion.a>

                <motion.a
                  href="https://github.com/sponsors/devKiNGCRiC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Heart className="h-5 w-5" />
                  <span>GitHub Sponsors</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Other Ways to Help */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Other Ways to Help
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center">
                  <span className="text-2xl mr-2">📢</span>
                  Spread the Word
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Share with classmates, post on social media, or recommend to your professors
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center">
                  <span className="text-2xl mr-2">💡</span>
                  Suggest Features
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Open issues on GitHub with feature requests or improvement ideas
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center">
                  <span className="text-2xl mr-2">🐛</span>
                  Report Bugs
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Help improve the platform by reporting any issues you encounter
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center">
                  <span className="text-2xl mr-2">⭐</span>
                  Leave a Review
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Share your experience on Reddit, Product Hunt, or other communities
                </p>
              </div>
            </div>
          </motion.div>

          {/* Thank You */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center p-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
          >
            <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Thank You! 🙏
            </h3>
            <p className="text-slate-700 dark:text-slate-300 max-w-xl mx-auto">
              Your support means the world and helps keep this educational tool accessible 
              to students everywhere, from India to around the globe.
            </p>
          </motion.div>

          {/* Back Button */}
          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
            >
              ← Back to Visualizer
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}

export default SupportPage
