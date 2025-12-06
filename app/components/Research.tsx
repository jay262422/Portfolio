'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import researchData from '@/data/research.json'
import Link from 'next/link'

export default function Research() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="research"
      ref={ref}
      className="py-20 bg-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Research Paper
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-50 p-8 rounded-lg shadow-md border border-gray-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {researchData.title}
          </h3>

          <div className="mb-6">
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Authors:</span>{' '}
              {researchData.authors.join(', ')}
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Publication:</span>{' '}
              {researchData.publication}
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Date:</span> {researchData.date}
            </p>
            {researchData.doi && (
              <p className="text-gray-700 mb-2">
                <span className="font-semibold">DOI:</span> {researchData.doi}
              </p>
            )}
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-2">Abstract</h4>
            <p className="text-gray-600 leading-relaxed">{researchData.abstract}</p>
          </div>

          {researchData.keywords && researchData.keywords.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-2">Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {researchData.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {researchData.link && (
            <Link
              href={researchData.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Read Full Paper
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  )
}

