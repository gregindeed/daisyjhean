"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface TimelineItem {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
  color: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      {/* Timeline line */}
      <motion.div 
        className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-teal-500 rounded-full"
        initial={{ height: 0 }}
        animate={{ height: '100%' }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
      
      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            className="relative flex items-start gap-6 group"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* Timeline dot */}
            <motion.div
              className={`relative z-10 w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-300`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
              whileHover={{ scale: 1.2 }}
            >
              <div className="w-2 h-2 bg-white rounded-full" />
            </motion.div>
            
            {/* Content */}
            <motion.div 
              className={`flex-1 bg-white rounded-lg shadow-lg p-6 border-l-4 hover:shadow-xl transition-all duration-300 cursor-pointer border-l-${item.color.replace('bg-', '')}`}
              whileHover={{ y: -2 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full whitespace-nowrap">
                  {item.period}
                </span>
              </div>
              
              <p className="text-gray-600 font-medium mb-4">{item.company}</p>
              
              <motion.ul 
                className="space-y-2"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: {
                      delayChildren: index * 0.2 + 0.4,
                      staggerChildren: 0.1
                    }
                  }
                }}
              >
                {item.description.map((desc, descIndex) => (
                  <motion.li
                    key={descIndex}
                    className="text-gray-700 flex items-start gap-2 group-hover:text-gray-900 transition-colors"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    {desc}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;