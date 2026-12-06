import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ExternalLink, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../Layout/Header'
import Footer from '../Layout/Footer'

const ResourcesPage: React.FC = () => {
  const resources = [
    {
      category: 'Books',
      icon: '📚',
      items: [
        {
          title: 'Introduction to Algorithms (CLRS)',
          description: 'The comprehensive guide to algorithms by MIT professors',
          link: 'https://amzn.to/3YourLink',
          affiliate: true
        },
        {
          title: 'Grokking Algorithms',
          description: 'An illustrated guide for programmers and curious learners',
          link: 'https://amzn.to/3YourLink2',
          affiliate: true
        },
        {
          title: 'Algorithm Design Manual',
          description: 'Practical approach to algorithm design by Steven Skiena',
          link: 'https://amzn.to/3YourLink3',
          affiliate: true
        }
      ]
    },
    {
      category: 'Online Courses',
      icon: '🎓',
      items: [
        {
          title: 'Algorithms Specialization - Stanford (Coursera)',
          description: 'Comprehensive algorithm course by Tim Roughgarden',
          link: 'https://coursera.org/...',
          affiliate: true
        },
        {
          title: 'Master the Coding Interview',
          description: 'Data Structures + Algorithms course on Udemy',
          link: 'https://udemy.com/...',
          affiliate: true
        },
        {
          title: 'MIT OpenCourseWare - Algorithms',
          description: 'Free MIT algorithm lectures and materials',
          link: 'https://ocw.mit.edu/courses/introduction-to-algorithms/',
          affiliate: false
        }
      ]
    },
    {
      category: 'Practice Platforms',
      icon: '💻',
      items: [
        {
          title: 'LeetCode',
          description: 'The best platform for coding interview preparation',
          link: 'https://leetcode.com',
          affiliate: false
        },
        {
          title: 'AlgoExpert',
          description: 'Curated coding interview questions with video explanations',
          link: 'https://www.algoexpert.io/product',
          affiliate: true
        },
        {
          title: 'HackerRank',
          description: 'Practice algorithms and prepare for interviews',
          link: 'https://hackerrank.com',
          affiliate: false
        }
      ]
    },
    {
      category: 'Visualizations & Tools',
      icon: '🎨',
      items: [
        {
          title: 'VisuAlgo',
          description: 'Visualizing data structures and algorithms through animation',
          link: 'https://visualgo.net',
          affiliate: false
        },
        {
          title: 'Big-O Cheat Sheet',
          description: 'Quick reference for algorithm complexity',
          link: 'https://www.bigocheatsheet.com',
          affiliate: false
        },
        {
          title: 'Algorithm Visualizer',
          description: 'Interactive visualization of algorithms',
          link: 'https://algorithm-visualizer.org',
          affiliate: false
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <BookOpen className="h-16 w-16 text-blue-500 mx-auto mb-4" />
            </motion.div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
              Learning Resources
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Curated resources to deepen your understanding of algorithms and data structures
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Some links are affiliate links that support this project at no extra cost to you
            </p>
          </div>

          {/* Resources Grid */}
          {resources.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                <span className="text-3xl mr-3">{category.icon}</span>
                {category.category}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((item, itemIndex) => (
                  <motion.a
                    key={itemIndex}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative bg-slate-50 dark:bg-slate-700/50 rounded-lg p-6 hover:shadow-md transition-all border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors pr-2">
                        {item.title}
                      </h3>
                      <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-blue-500 flex-shrink-0" />
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {item.description}
                    </p>
                    {item.affiliate && (
                      <span className="inline-block px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 text-xs rounded-full">
                        Affiliate Link
                      </span>
                    )}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800"
          >
            <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2 flex items-center">
              <Star className="h-5 w-5 mr-2" />
              About Affiliate Links
            </h3>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              We may earn a small commission from purchases made through affiliate links. 
              This helps support the development and maintenance of AlgoVisualizer Pro at no additional 
              cost to you. We only recommend resources we genuinely believe are valuable.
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

export default ResourcesPage
