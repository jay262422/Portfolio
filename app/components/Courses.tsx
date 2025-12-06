'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import coursesData from '@/data/courses.json'

export default function Courses() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const coreCourses = coursesData.filter((course) => course.category === 'Core')
  const electiveCourses = coursesData.filter(
    (course) => course.category === 'Elective'
  )

  return (
    <section
      id="courses"
      ref={ref}
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Courses
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Courses completed during B.Tech in Computer Science and Engineering
          </p>
        </motion.div>

        {/* Core Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">
            Core Courses
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {course.name}
                </h4>
                <p className="text-gray-600 text-sm">{course.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Elective Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">
            Elective Courses
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {electiveCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {course.name}
                </h4>
                <p className="text-gray-600 text-sm">{course.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

