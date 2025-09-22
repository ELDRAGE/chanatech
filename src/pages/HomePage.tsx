import React from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { GallerySection } from '../components/GallerySection';
import { PartnersSection } from '../components/PartnersSection';
import { ContactSection } from '../components/ContactSection';
import { StatsSection } from '../components/StatsSection';
export const HomePage = () => {
  return <motion.main className="flex-1" initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.5
  }}>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <GallerySection />
      <PartnersSection />
      <ContactSection />
    </motion.main>;
};