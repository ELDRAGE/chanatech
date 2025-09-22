import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building2Icon, UsersIcon, CheckCircleIcon, GlobeIcon } from 'lucide-react';
export const StatsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  const stats = [{
    icon: <Building2Icon className="w-10 h-10 text-[#3782ff]" />,
    value: 150,
    title: 'Projects Completed'
  }, {
    icon: <UsersIcon className="w-10 h-10 text-[#3782ff]" />,
    value: 50,
    title: 'Team Members'
  }, {
    icon: <CheckCircleIcon className="w-10 h-10 text-[#3782ff]" />,
    value: 15,
    title: 'Years Experience'
  }, {
    icon: <GlobeIcon className="w-10 h-10 text-[#3782ff]" />,
    value: 10,
    title: 'Cities Served'
  }];
  return <section className="py-16 bg-[#02234e] text-white">
      <div className="container mx-auto px-4">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => <StatCounter key={index} icon={stat.icon} endValue={stat.value} title={stat.title} isInView={inView} delay={index * 0.1} />)}
        </div>
      </div>
    </section>;
};
interface StatCounterProps {
  icon: React.ReactNode;
  endValue: number;
  title: string;
  isInView: boolean;
  delay: number;
}
const StatCounter: React.FC<StatCounterProps> = ({
  icon,
  endValue,
  title,
  isInView,
  delay
}) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const increment = endValue / (duration / 16); // 60fps
      setTimeout(() => {
        const timer = setInterval(() => {
          start += increment;
          if (start >= endValue) {
            setCount(endValue);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        return () => clearInterval(timer);
      }, delay * 1000);
    }
  }, [isInView, endValue, delay]);
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={isInView ? {
    opacity: 1,
    y: 0
  } : {}} transition={{
    duration: 0.5,
    delay
  }} className="text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <div className="text-4xl font-bold mb-2">{count}+</div>
      <div className="text-gray-300">{title}</div>
    </motion.div>;
};