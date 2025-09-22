import React from 'react';
import { motion } from 'framer-motion';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon, ChevronRightIcon } from 'lucide-react';
export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const quickLinks = [{
    name: 'Home',
    href: '#home'
  }, {
    name: 'About Us',
    href: '#about'
  }, {
    name: 'Services',
    href: '#services'
  }, {
    name: 'Gallery',
    href: '#gallery'
  }, {
    name: 'Contact',
    href: '#contact'
  }];
  const services = [{
    name: 'Fleet Management',
    href: '#services'
  }, {
    name: 'Contracting',
    href: '#services'
  }, {
    name: 'Construction',
    href: '#services'
  }, {
    name: 'ICT Services',
    href: '#services'
  }, {
    name: 'Earth Moving Equipment',
    href: '#services'
  }];
  const socialLinks = [{
    icon: <FacebookIcon className="w-5 h-5" />,
    href: '#'
  }, {
    icon: <TwitterIcon className="w-5 h-5" />,
    href: '#'
  }, {
    icon: <InstagramIcon className="w-5 h-5" />,
    href: '#'
  }, {
    icon: <LinkedinIcon className="w-5 h-5" />,
    href: '#'
  }];
  return <footer className="bg-[#02234e] text-white">
      <div className="container mx-auto px-4">
        <div className="pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Chanatech<span className="text-[#3782ff]">.</span>
              </h3>
              <p className="text-gray-300 mb-6">
                Revolutionizing the Construction and Fleet Management Industries
                in Zambia through innovation, collaboration, and sustainable
                solutions.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((link, index) => <motion.a key={index} href={link.href} className="bg-white/10 hover:bg-[#3782ff] p-2 rounded-full transition-colors" whileHover={{
                y: -3
              }}>
                    {link.icon}
                  </motion.a>)}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => <li key={index}>
                    <a href={link.href} className="text-gray-300 hover:text-[#3782ff] flex items-center transition-colors">
                      <ChevronRightIcon className="w-4 h-4 mr-2" />
                      {link.name}
                    </a>
                  </li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6">Our Services</h3>
              <ul className="space-y-3">
                {services.map((service, index) => <li key={index}>
                    <a href={service.href} className="text-gray-300 hover:text-[#3782ff] flex items-center transition-colors">
                      <ChevronRightIcon className="w-4 h-4 mr-2" />
                      {service.name}
                    </a>
                  </li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
              <address className="text-gray-300 not-italic space-y-3">
                <p>Plot 2334/M off leopards Hill Road</p>
                <p>woodlands Extension LUSAKA</p>
                <p>Phone: +260 956 343 466</p>
                <p>WhatsApp: +260 967 532 633</p>
                <p>Email: chanatechconltd@gmail.com</p>
              </address>
            </div>
          </div>
        </div>
        <div className="py-6 border-t border-gray-700 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Chanatech Contractors (Z) Limited. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>;
};