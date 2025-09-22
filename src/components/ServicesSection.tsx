import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ServiceModal, ServiceDetails } from './ServiceModal';
export const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  const [selectedService, setSelectedService] = useState<ServiceDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const services = [{
    id: 1,
    image: 'https://trackntrace.co.ke/wp-content/uploads/2023/06/fleet3.jpg',
    title: 'Fleet Management',
    description: 'Comprehensive fleet management solutions tailored to optimize your transportation operations and maximize efficiency.',
    shortDescription: 'Logistics Escort Services, Breakdown Assistance Clearing, Tracking and many more.',
    features: ['Real-time GPS tracking and monitoring', 'Logistics escort services', 'Breakdown assistance and clearing', 'Fleet maintenance scheduling', 'Driver performance monitoring', 'Fuel consumption optimization'],
    benefits: ['Reduced operational costs', 'Improved vehicle lifespan', 'Enhanced driver safety', 'Optimized route planning', 'Increased operational efficiency']
  }, {
    id: 2,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Contracting',
    description: 'Professional contracting services for institutions and organizations seeking reliable partners for their projects.',
    shortDescription: 'The company can be contracted to provide goods and services to an institution.',
    features: ['Project management', 'Supply chain solutions', 'Resource allocation', 'Quality control processes', 'Transparent reporting', 'Customized contracting solutions'],
    benefits: ['Streamlined procurement processes', 'Consistent quality standards', 'Cost-effective solutions', 'Reliable delivery timelines', 'Dedicated project support']
  }, {
    id: 3,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Construction',
    description: 'Full-service construction solutions for residential, commercial, and institutional projects across Zambia.',
    shortDescription: 'Housing, Schools, Malls, and Office Blocks for both government and non-governmental organizations.',
    features: ['Residential construction', 'Commercial building projects', 'Institutional facilities', 'Infrastructure development', 'Renovation and remodeling', 'Architectural planning'],
    benefits: ['Quality craftsmanship', 'Adherence to timelines', 'Budget-conscious planning', 'Regulatory compliance', 'Sustainable building practices']
  }, {
    id: 4,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'ICT Services',
    description: 'Cutting-edge information and communication technology solutions to enhance business operations and connectivity.',
    shortDescription: 'Comprehensive information and communication technology solutions for businesses.',
    features: ['Network infrastructure setup', 'IT system integration', 'Software implementation', 'Technical support services', 'Data security solutions', 'Cloud computing services'],
    benefits: ['Improved operational efficiency', 'Enhanced data security', 'Streamlined communication', 'Reduced IT downtime', 'Scalable technology solutions']
  }, {
    id: 5,
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'General Construction',
    description: 'Versatile construction services designed to meet the diverse needs of our clients across various sectors.',
    shortDescription: 'Full range of construction services tailored to meet diverse project needs.',
    features: ['Civil engineering projects', 'Structural construction', 'Interior finishing', 'Project management', 'Site preparation', 'Construction consultation'],
    benefits: ['Expert craftsmanship', 'Comprehensive project oversight', 'Quality material sourcing', 'Efficient project execution', 'Regulatory compliance']
  }, {
    id: 6,
    image: 'https://www.flyerdistributionmelbourne.com.au/wp-content/uploads/2018/08/matrikas-productspage.png',
    title: 'Stationary & Print Materials',
    description: 'High-quality stationery and printing services for businesses and organizations of all sizes.',
    shortDescription: 'High-quality stationary supplies and professional printing services.',
    features: ['Office stationery supplies', 'Custom printing services', 'Branded materials', 'Marketing collateral', 'Document printing', 'Graphic design services'],
    benefits: ['Professional business image', 'Consistent branding', 'Quality materials', 'Customized solutions', 'Timely delivery']
  }, {
    id: 7,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    title: 'Personal Protective Equipment',
    description: 'Comprehensive range of safety gear and equipment to ensure workplace safety and regulatory compliance.',
    shortDescription: 'Safety gear and equipment to ensure workplace safety compliance.',
    features: ['Safety helmets and headgear', 'High-visibility clothing', 'Protective footwear', 'Respiratory protection', 'Fall protection equipment', 'Safety gloves and eyewear'],
    benefits: ['Enhanced workplace safety', 'Regulatory compliance', 'Reduced workplace injuries', 'Employee confidence', 'Customized safety solutions']
  }, {
    id: 8,
    image: 'https://dmt55mxnkgbz2.cloudfront.net/900x0_s3-41377-MNSW-DOOS-EX-WL-MILESTONE-3.jpg',
    title: 'Earth Moving Equipment',
    description: 'Specialized heavy machinery for construction and earthworks projects, available for rent or purchase.',
    shortDescription: 'Heavy machinery for construction and earthworks projects.',
    features: ['Excavators and bulldozers', 'Loaders and backhoes', 'Graders and scrapers', 'Dump trucks', 'Compaction equipment', 'Trenchers and boring machines'],
    benefits: ['Access to specialized equipment', 'Reduced capital investment', 'Flexible rental options', 'Maintained and certified machinery', 'Technical support and training']
  }];
  const openServiceModal = (service: ServiceDetails) => {
    setSelectedService(service);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };
  const closeServiceModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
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
  return <section id="services" className="py-20 bg-gray-50">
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
            Our <span className="text-[#3782ff]">Services</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#3782ff] mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600">
            We provide a comprehensive range of services across construction,
            fleet management, and more, all designed to meet your specific needs
            with excellence and reliability.
          </p>
        </motion.div>
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(service => <motion.div key={service.id} variants={itemVariants} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group" onClick={() => openServiceModal(service)} whileHover={{
          y: -5
        }}>
              <div className="relative h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02234e]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4">
                    <span className="text-white text-sm font-medium">
                      View Details
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-[#3782ff] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.shortDescription}</p>
              </div>
            </motion.div>)}
        </motion.div>
      </div>
      <ServiceModal service={selectedService} isOpen={isModalOpen} onClose={closeServiceModal} />
    </section>;
};