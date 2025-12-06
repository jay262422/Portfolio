'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import educationData from '@/data/education.json'

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Education
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line - hidden on mobile, visible on desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-300 -translate-x-1/2"></div>

            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative mb-12 md:mb-16"
              >
                <div className="flex flex-col md:flex-row md:items-center">
                  {/* Left side - even index */}
                  {index % 2 === 0 ? (
                    <>
                      <div className="md:w-1/2 md:pr-8 mb-4 md:mb-0">
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {edu.degree}
                          </h3>
                          <p className="text-primary-600 font-semibold mb-2">
                            {edu.institution}
                          </p>
                          <p className="text-gray-600 mb-2">
                            {edu.field}
                          </p>
                          <p className="text-sm text-gray-500 mb-3">
                            {edu.startDate} - {edu.endDate}
                          </p>
                          <p className="text-gray-600">{edu.description}</p>
                        </div>
                      </div>
                      {/* Timeline dot */}
                      <div className="hidden md:flex md:w-8 md:justify-center md:items-center">
                        <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                      </div>
                      {/* Spacer for right side */}
                      <div className="md:w-1/2 md:pl-8"></div>
                    </>
                  ) : (
                    <>
                      {/* Spacer for left side */}
                      <div className="md:w-1/2 md:pr-8"></div>
                      {/* Timeline dot */}
                      <div className="hidden md:flex md:w-8 md:justify-center md:items-center">
                        <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                      </div>
                      {/* Right side - odd index */}
                      <div className="md:w-1/2 md:pl-8 mb-4 md:mb-0">
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {edu.degree}
                          </h3>
                          <p className="text-primary-600 font-semibold mb-2">
                            {edu.institution}
                          </p>
                          <p className="text-gray-600 mb-2">
                            {edu.field}
                          </p>
                          <p className="text-sm text-gray-500 mb-3">
                            {edu.startDate} - {edu.endDate}
                          </p>
                          <p className="text-gray-600">{edu.description}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {/* Mobile timeline dot */}
                <div className="md:hidden absolute left-0 top-6 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg -translate-x-2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

