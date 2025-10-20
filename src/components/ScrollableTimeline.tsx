"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Building } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export interface TimelineEvent {
  id: string;
  date: string;
  year: number;
  title: string;
  company: string;
  location: string;
  description: string[];
  type: 'work' | 'education' | 'volunteer';
  color: string;
  icon?: React.ReactNode;
}

interface ScrollableTimelineProps {
  events: TimelineEvent[];
}

const ScrollableTimeline: React.FC<ScrollableTimelineProps> = ({ events }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Sort events by year
  const sortedEvents = [...events].sort((a, b) => a.year - b.year);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollTo = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === 'right' ? scrollAmount : -scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const scrollToEvent = (index: number) => {
    if (scrollContainerRef.current) {
      const eventWidth = 400; // Approximate width of each event
      const newScrollLeft = index * (eventWidth + 24); // 24 is gap
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'work':
        return <Building className="w-5 h-5" />;
      case 'education':
        return <Calendar className="w-5 h-5" />;
      case 'volunteer':
        return <MapPin className="w-5 h-5" />;
      default:
        return <Calendar className="w-5 h-5" />;
    }
  };

  return (
    <div className="relative w-full">
      {/* Timeline Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-semibold text-gray-900">Career Journey</h3>
          <div className="text-sm text-gray-500">
            {sortedEvents.length} events • {sortedEvents[0]?.year} - {sortedEvents[sortedEvents.length - 1]?.year}
          </div>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => scrollTo('left')}
            disabled={!canScrollLeft}
            className="p-2"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => scrollTo('right')}
            disabled={!canScrollRight}
            className="p-2"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Year Navigation */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {Array.from(new Set(sortedEvents.map(event => event.year))).map((year, index) => (
          <Button
            key={year}
            variant={currentIndex === index ? "default" : "outline"}
            size="sm"
            onClick={() => scrollToEvent(index)}
            className="text-xs"
          >
            {year}
          </Button>
        ))}
      </div>

      {/* Main Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute top-16 left-0 w-full h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-teal-200 z-0" />
        
        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 scroll-smooth"
          onScroll={checkScrollButtons}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {sortedEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="flex-shrink-0 w-80 relative"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Timeline Dot */}
              <motion.div
                className={`absolute top-14 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full ${event.color} border-4 border-white shadow-lg z-10`}
                whileHover={{ scale: 1.3 }}
                transition={{ duration: 0.2 }}
              />
              
              {/* Year Badge */}
              <motion.div
                className="text-center mb-4"
                whileHover={{ scale: 1.05 }}
              >
                <span className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${event.color}`}>
                  {event.year}
                </span>
              </motion.div>

              {/* Event Card */}
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`mt-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 overflow-hidden border-l-${event.color.replace('bg-', '')}`}>
                  <CardContent className="p-6">
                    {/* Event Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`p-2 rounded-lg ${event.color} bg-opacity-20`}>
                        {getTypeIcon(event.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 line-clamp-2">
                          {event.title}
                        </h4>
                        <p className="text-gray-600 font-medium text-sm">
                          {event.company}
                        </p>
                        <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                          <MapPin className="w-3 h-3" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      {event.description.slice(0, 3).map((desc, descIndex) => (
                        <motion.div
                          key={descIndex}
                          className="flex items-start gap-2 text-gray-700 text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + descIndex * 0.05 }}
                        >
                          <span className={`w-1.5 h-1.5 ${event.color} rounded-full mt-2 flex-shrink-0`} />
                          <span className="line-clamp-2">{desc}</span>
                        </motion.div>
                      ))}
                      {event.description.length > 3 && (
                        <motion.p 
                          className="text-gray-500 text-xs italic"
                          whileHover={{ scale: 1.02 }}
                        >
                          +{event.description.length - 3} more responsibilities...
                        </motion.p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicators */}
        <div className="flex justify-center mt-4">
          <div className="flex gap-1">
            {sortedEvents.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / 3) === Math.floor(index / 3)
                    ? 'bg-blue-500'
                    : 'bg-gray-300'
                }`}
                onClick={() => scrollToEvent(index)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <motion.div
        className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-4 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-blue-600">
            {sortedEvents.filter(e => e.type === 'work').length}
          </div>
          <div className="text-sm text-gray-600">Work Positions</div>
        </Card>
        <Card className="p-4 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-green-600">
            {sortedEvents.filter(e => e.type === 'education').length}
          </div>
          <div className="text-sm text-gray-600">Education</div>
        </Card>
        <Card className="p-4 text-center hover:shadow-md transition-shadow">
          <div className="text-2xl font-bold text-orange-600">
            {sortedEvents.filter(e => e.type === 'volunteer').length}
          </div>
          <div className="text-sm text-gray-600">Volunteer Roles</div>
        </Card>
      </motion.div>
    </div>
  );
};

export default ScrollableTimeline;