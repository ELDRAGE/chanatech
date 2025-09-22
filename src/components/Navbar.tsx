import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MenuIcon, XIcon, PhoneIcon } from 'lucide-react';
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#02234e] shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5
          }} className="flex items-center">
              <img src="/WhatsApp_Image_2025-08-18_at_21.46.53_5fd9235a.jpg" alt="Chanatech Contractors Limited Logo" className="h-12 md:h-14" />
            </motion.div>
          </Link>
          <div className="hidden lg:flex items-center space-x-8">
            {['Home', 'About', 'Services', 'Gallery', 'Partners', 'Contact'].map((item, index) => <motion.a key={item} href={`#${item.toLowerCase()}`} className="text-white hover:text-orange-400 transition-colors" initial={{
            opacity: 0,
            y: -10
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.3,
            delay: index * 0.1
          }}>
                {item}
              </motion.a>)}
          </div>
          <motion.div className="hidden lg:flex items-center" initial={{
          opacity: 0,
          x: 20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.5
        }}>
            <a href="tel:+260956343466" className="flex items-center bg-[#3782ff] hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors">
              <PhoneIcon className="w-4 h-4 mr-2" />
              <span>Call Us</span>
            </a>
          </motion.div>
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
              {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && <motion.div className="lg:hidden bg-[#02234e] shadow-xl" initial={{
      opacity: 0,
      height: 0
    }} animate={{
      opacity: 1,
      height: 'auto'
    }} exit={{
      opacity: 0,
      height: 0
    }}>
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {['Home', 'About', 'Services', 'Gallery', 'Partners', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-white hover:text-orange-400 transition-colors py-2">
                  {item}
                </a>)}
              <a href="tel:+260956343466" className="flex items-center justify-center bg-[#3782ff] hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors">
                <PhoneIcon className="w-4 h-4 mr-2" />
                <span>Call Us</span>
              </a>
            </div>
          </div>
        </motion.div>}
    </header>;
};