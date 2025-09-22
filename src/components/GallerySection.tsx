import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { XIcon, ChevronLeftIcon, ChevronRightIcon, ZoomInIcon } from 'lucide-react';
export const GallerySection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isGridView, setIsGridView] = useState<boolean>(true);
  const images = [{
    url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Construction Site'
  }, {
    url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Building Project'
  }, {
    url: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80',
    title: 'Construction Team'
  }, {
    url: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1239&q=80',
    title: 'Fleet Management'
  }, {
    url: 'https://images.unsplash.com/photo-1485083269755-a7b559a4fe5e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Office Building'
  }, {
    url: 'https://images.unsplash.com/photo-1512187849-463fdb898f21?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Transportation'
  }];
  const openLightbox = (url: string, index: number) => {
    setSelectedImage(url);
    setCurrentImageIndex(index);
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };
  const navigateImage = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentImageIndex(prev => (prev + 1) % images.length);
      setSelectedImage(images[(currentImageIndex + 1) % images.length].url);
    } else {
      setCurrentImageIndex(prev => (prev - 1 + images.length) % images.length);
      setSelectedImage(images[(currentImageIndex - 1 + images.length) % images.length].url);
    }
  };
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
      scale: 0.8
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  const gridItemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.2)',
      transition: {
        duration: 0.3
      }
    }
  };
  return <section id="gallery" className="py-20 bg-white">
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
            Our <span className="text-[#3782ff]">Gallery</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#3782ff] mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600">
            Take a look at some of our past projects and achievements in
            construction and fleet management across Zambia.
          </p>
          <div className="flex justify-center mt-6 space-x-4">
            <button onClick={() => setIsGridView(true)} className={`px-4 py-2 rounded-md transition-colors ${isGridView ? 'bg-[#02234e] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              Grid View
            </button>
            <button onClick={() => setIsGridView(false)} className={`px-4 py-2 rounded-md transition-colors ${!isGridView ? 'bg-[#02234e] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              Carousel View
            </button>
          </div>
        </motion.div>
        {isGridView ? <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((image, index) => <motion.div key={index} variants={gridItemVariants} whileHover="hover" className="relative overflow-hidden rounded-lg shadow-md cursor-pointer h-40" onClick={() => openLightbox(image.url, index)}>
                <img src={image.url} alt={image.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02234e]/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-between">
                  <div className="p-2">
                    <h3 className="text-white text-sm font-medium">
                      {image.title}
                    </h3>
                  </div>
                  <div className="p-2">
                    <ZoomInIcon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>)}
          </motion.div> : <motion.div ref={ref} initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} className="relative max-w-3xl mx-auto">
            <div className="relative overflow-hidden rounded-lg shadow-lg h-96">
              <AnimatePresence mode="wait">
                <motion.img key={currentImageIndex} src={images[currentImageIndex].url} alt={images[currentImageIndex].title} className="w-full h-full object-cover" initial={{
              opacity: 0,
              x: 100
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -100
            }} transition={{
              duration: 0.5
            }} />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#02234e]/80 to-transparent opacity-70 flex items-end">
                <div className="p-6 w-full">
                  <h3 className="text-white text-xl font-semibold">
                    {images[currentImageIndex].title}
                  </h3>
                  <p className="text-white/80 mt-2">
                    {currentImageIndex + 1} / {images.length}
                  </p>
                </div>
              </div>
            </div>
            <button onClick={() => navigateImage('prev')} className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full transition-colors" aria-label="Previous image">
              <ChevronLeftIcon className="w-6 h-6 text-white" />
            </button>
            <button onClick={() => navigateImage('next')} className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full transition-colors" aria-label="Next image">
              <ChevronRightIcon className="w-6 h-6 text-white" />
            </button>
            <div className="flex justify-center mt-4 space-x-2">
              {images.map((_, index) => <button key={index} onClick={() => {
            setCurrentImageIndex(index);
          }} className={`w-3 h-3 rounded-full transition-all ${currentImageIndex === index ? 'bg-[#3782ff] w-8' : 'bg-gray-300 hover:bg-gray-400'}`} aria-label={`Go to image ${index + 1}`} />)}
            </div>
          </motion.div>}
      </div>
      {/* Lightbox */}
      {selectedImage && <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button className="absolute top-6 right-6 text-white hover:text-[#3782ff] transition-colors" onClick={closeLightbox}>
            <XIcon className="w-8 h-8" />
          </button>
          <button onClick={e => {
        e.stopPropagation();
        navigateImage('prev');
      }} className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/30 p-3 rounded-full transition-colors" aria-label="Previous image">
            <ChevronLeftIcon className="w-6 h-6 text-white" />
          </button>
          <motion.img key={selectedImage} src={selectedImage} alt="Gallery preview" className="max-w-full max-h-[80vh] object-contain" onClick={e => e.stopPropagation()} initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.3
      }} />
          <button onClick={e => {
        e.stopPropagation();
        navigateImage('next');
      }} className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/30 p-3 rounded-full transition-colors" aria-label="Next image">
            <ChevronRightIcon className="w-6 h-6 text-white" />
          </button>
          <div className="absolute bottom-8 left-0 right-0 text-center">
            <p className="text-white text-lg font-medium">
              {images[currentImageIndex].title}
            </p>
            <p className="text-white/70 mt-1">
              {currentImageIndex + 1} / {images.length}
            </p>
          </div>
        </motion.div>}
    </section>;
};