"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillBarsProps {
  skills: Skill[];
}

const SkillBars: React.FC<SkillBarsProps> = ({ skills }) => {
  return (
    <div className="space-y-6">
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          className="group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors">
              {skill.name}
            </span>
            <motion.span 
              className="text-sm text-gray-500 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.5 }}
            >
              {skill.level}%
            </motion.span>
          </div>
          
          {/* Skill bar background */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
            {/* Animated skill bar fill */}
            <motion.div
              className={`h-full rounded-full ${skill.color} shadow-sm relative overflow-hidden`}
              initial={{ width: 0 }}
              animate={{ width: `${skill.level}%` }}
              transition={{ 
                duration: 1.2, 
                delay: index * 0.1 + 0.3,
                ease: "easeOut"
              }}
            >
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.5,
                  delay: index * 0.1 + 1,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default SkillBars;