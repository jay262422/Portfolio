'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skills = [
    'Python',
    'C',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Matlab',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Java',
    'SQL',
    'MySQL',
    'MongoDB',
    'Git',
    'Jupyter Notebook',
    'XAMPP',
    'Linux',
    'Docker',
    'AWS',
    'OOP',
    'Web Development',
    'Computer Vision',
    'AI',
    'IoT',
    'Machine Learning',
    'Networking',
  ]

  return (
    <section
      id="about"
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
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Who I Am
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I'm a recent B.Tech graduate in Computer Science and Engineering
              with a passion for software development and problem-solving. I
              enjoy building innovative solutions and learning new technologies.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Throughout my academic journey, I've worked on various projects
              ranging from web applications to machine learning models. I'm
              always eager to take on new challenges and contribute to
              meaningful projects.
            </p>
            <p className="text-gray-600 leading-relaxed">
              When I'm not coding, I enjoy reading tech blogs, contributing to
              open-source projects, and exploring new frameworks and tools.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.8 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: 0.5 + index * 0.05,
                  }}
                  className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium hover:bg-primary-200 transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

