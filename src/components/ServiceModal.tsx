import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
export interface ServiceDetails {
  id: number;
  title: string;
  image: string;
  description: string;
  features: string[];
  benefits: string[];
}
interface ServiceModalProps {
  service: ServiceDetails | null;
  isOpen: boolean;
  onClose: () => void;
}
export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  isOpen,
  onClose
}) => {
  if (!service) return null;
  return <AnimatePresence>
      {isOpen && <>
          <motion.div className="fixed inset-0 bg-black/70 z-50" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} />
          <motion.div className="fixed inset-0 z-50 overflow-y-auto" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }}>
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <motion.div className="w-full max-w-3xl bg-white rounded-lg shadow-xl overflow-hidden" initial={{
            scale: 0.9,
            opacity: 0,
            y: 20
          }} animate={{
            scale: 1,
            opacity: 1,
            y: 0
          }} exit={{
            scale: 0.9,
            opacity: 0,
            y: 20
          }} transition={{
            type: 'spring',
            duration: 0.5
          }} onClick={e => e.stopPropagation()}>
                <div className="relative">
                  <img src={service.image} alt={service.title} className="w-full h-64 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02234e]/90 to-transparent flex items-end">
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-[#3782ff] bg-black/30 hover:bg-black/50 p-2 rounded-full transition-colors">
                    <XIcon className="w-6 h-6" />
                  </button>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-2 text-[#02234e]">
                      Description
                    </h4>
                    <p className="text-gray-700">{service.description}</p>
                  </div>
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-2 text-[#02234e]">
                      Key Features
                    </h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      {service.features.map((feature, index) => <li key={index}>{feature}</li>)}
                    </ul>
                  </div>
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-2 text-[#02234e]">
                      Benefits
                    </h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      {service.benefits.map((benefit, index) => <li key={index}>{benefit}</li>)}
                    </ul>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button onClick={onClose} className="px-6 py-2 bg-[#3782ff] hover:bg-blue-600 text-white rounded-md transition-colors">
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
};