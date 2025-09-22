import React, { useEffect, useState, useRef, Children } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronRightIcon, ChevronLeftIcon, ChevronDownIcon } from 'lucide-react';
export const HeroSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  // Slideshow state
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideInterval = useRef<NodeJS.Timeout | null>(null);
  const slides = [{
    image: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80',
    title: 'Building Excellence',
    subtitle: "Transforming Zambia's Infrastructure"
  }, {
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Quality Construction',
    subtitle: 'From Concept to Completion'
  }, {
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1239&q=80',
    title: 'Fleet Management',
    subtitle: 'Efficient Transportation Solutions'
  }];
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  // Slideshow automation
  useEffect(() => {
    startSlideshow();
    return () => {
      if (slideInterval.current) {
        clearInterval(slideInterval.current);
      }
    };
  }, []);
  const startSlideshow = () => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
    }
    slideInterval.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
  };
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    startSlideshow(); // Reset interval when manually changing slides
  };
  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
    startSlideshow();
  };
  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    startSlideshow();
  };
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  };
  return <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div key={currentSlide} initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} transition={{
          duration: 1
        }} className="absolute inset-0">
            <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: `url(${slides[currentSlide].image})`,
            filter: 'brightness(0.4)'
          }} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[#02234e]/70"></div>
      </div>

      {/* Slideshow controls */}
      <button onClick={prevSlide} className="absolute left-4 z-20 text-white hover:text-[#3782ff] transition-colors bg-black/30 hover:bg-black/50 p-2 rounded-full" aria-label="Previous slide">
        <ChevronLeftIcon className="w-8 h-8" />
      </button>
      <button onClick={nextSlide} className="absolute right-4 z-20 text-white hover:text-[#3782ff] transition-colors bg-black/30 hover:bg-black/50 p-2 rounded-full" aria-label="Next slide">
        <ChevronRightIcon className="w-8 h-8" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center space-x-2">
        {slides.map((_, index) => <button key={index} onClick={() => goToSlide(index)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-[#3782ff] w-10' : 'bg-white/60 hover:bg-white'}`} aria-label={`Go to slide ${index + 1}`} />)}
      </div>

      <div className="container mx-auto px-4 z-10">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants} className="max-w-4xl">
          <motion.p variants={itemVariants} className="text-[#3782ff] font-medium mb-2">
            Welcome to Chanatech Contractors
          </motion.p>
          <motion.div variants={itemVariants}>
            <AnimatePresence mode="wait">
              <motion.h1 key={currentSlide} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} exit={{
              opacity: 0,
              y: -20
            }} transition={{
              duration: 0.5
            }} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                {slides[currentSlide].title}{' '}
                <span className="text-[#3782ff]">
                  {slides[currentSlide].subtitle}
                </span>
              </motion.h1>
            </AnimatePresence>
          </motion.div>
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            We revolutionize the Construction and Fleet Management Industries in
            Zambia through innovation, collaboration, and sustainable solutions.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a href="#services" className="bg-[#3782ff] hover:bg-blue-600 text-white px-8 py-3 rounded-md font-medium transition-colors flex items-center">
              Our Services
              <ChevronRightIcon className="ml-2 w-5 h-5" />
            </a>
            <a href="#contact" className="bg-transparent hover:bg-white/10 text-white border border-white px-8 py-3 rounded-md font-medium transition-colors">
              Contact Us
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div initial={{
      y: 100,
      opacity: 0
    }} animate={{
      y: 0,
      opacity: 1
    }} transition={{
      delay: 1,
      duration: 1,
      ease: 'easeOut'
    }} className="absolute bottom-28 left-1/2 transform -translate-x-1/2">
        <a href="#about" className="flex flex-col items-center text-white">
          <span className="text-sm mb-2">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
            <motion.div initial={{
            y: 0
          }} animate={{
            y: 10
          }} transition={{
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 1.5
          }} className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </a>
      </motion.div>
    </section>;
};