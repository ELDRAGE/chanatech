import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
export const PartnersSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  const partners = [{
    name: 'Effektiv Water and Energy Solutions SA',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  }, {
    name: 'Green Serve SA',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  }, {
    name: 'Super Igloo',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  }, {
    name: 'Hero Dao',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  },{
    name: 'Kuka Robotics',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  }, {
    name: 'Seraphins International',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  }, {
    name: 'IMCI+ALLIANCE',
    logo: 'https://via.placeholder.com/150x80?text=Logo',
  }];
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  return <section id="partners" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div initial={{
        opacity: 0,
        y: 50
      }} animate={inView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.7
      }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-[#3782ff]">Partners</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#3782ff] mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600">
            We collaborate with industry leaders to deliver exceptional results
            and innovative solutions.
          </p>
        </motion.div>
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => <motion.div key={index} variants={itemVariants} whileHover={{
          y: -10,
          boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.1)',
          transition: {
            duration: 0.3
          }
        }} className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center gap-4 h-40 border border-gray-100">
              <motion.div className="w-16 h-16 rounded-full overflow-hidden" whileHover={{
            rotate: 360
          }} transition={{
            duration: 1.5,
            ease: 'easeInOut'
          }}>
                <img src={partner.logo} alt={partner.name} className="w-full h-full object-cover" />
              </motion.div>
              <h3 className="text-center font-medium text-[#02234e] text-sm">
                {partner.name}
              </h3>
            </motion.div>)}
        </motion.div>
        <motion.div initial={{
        opacity: 0,
        y: 50
      }} animate={inView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        delay: 0.5,
        duration: 0.7
      }} className="flex justify-center mt-12">
          <div className="py-3 px-8 border-2 border-[#3782ff] text-[#02234e] rounded-full inline-flex items-center space-x-2 group cursor-pointer hover:bg-[#3782ff] hover:text-white transition-colors">
            <span className="font-medium">Become a Partner</span>
            <motion.span animate={{
            x: [0, 5, 0]
          }} transition={{
            repeat: Infinity,
            duration: 1.5
          }}>
              →
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>;
};