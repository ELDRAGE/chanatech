import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
export const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  return <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div ref={ref} initial={{
        opacity: 0,
        y: 50
      }} animate={inView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.7
      }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-[#3782ff]">Us</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#3782ff] mx-auto rounded-full"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={inView ? {
          opacity: 1,
          x: 0
        } : {}} transition={{
          duration: 0.7,
          delay: 0.2
        }}>
            <h3 className="text-2xl font-semibold mb-4">Our Background</h3>
            <p className="text-gray-600 mb-6">
              Chanatech Contractors (Z) limited was born out of the desire of
              Zambians who have jointly put resources together and employed
              different disciplines within Zambia, combined with different
              skills and expertise with the aim of revolutionizing the
              Construction and fleet Management Industries in Zambia.
            </p>
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#3782ff]">
                <h4 className="text-xl font-semibold mb-2">Vision</h4>
                <p className="text-gray-600">
                  "To be a transformative leader in sustainable energy and
                  petroleum solutions, creating integrated value chains that
                  empower communities, protect the environment, and drive
                  economic resilience across the globe."
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#02234e]">
                <h4 className="text-xl font-semibold mb-2">Mission</h4>
                <p className="text-gray-600">
                  "Our mission is to facilitate sustainable value chains that
                  seamlessly supply petroleum and generate renewable energy. We
                  are committed to innovation, collaboration, and ethical
                  practices that enhance energy accessibility, promote
                  environmental stewardship, and contribute to the well-being of
                  communities we serve."
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={inView ? {
          opacity: 1,
          x: 0
        } : {}} transition={{
          duration: 0.7,
          delay: 0.4
        }} className="relative">
            <div className="relative z-10">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="Construction site with workers" className="rounded-lg shadow-xl w-full h-auto" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#3782ff] rounded-lg -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#02234e] rounded-lg -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>;
};