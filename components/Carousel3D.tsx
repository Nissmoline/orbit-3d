import React, { useState, useEffect } from 'react';
import { motion, useAnimation, PanInfo } from 'framer-motion';
import { CarouselItemData } from '../types';
import { CAROUSEL_CONFIG } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Carousel3DProps {
  items: CarouselItemData[];
}

const Carousel3D: React.FC<Carousel3DProps> = ({ items }) => {
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const controls = useAnimation();
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsive Configuration
  const itemWidth = isMobile ? 220 : CAROUSEL_CONFIG.itemWidth;
  const itemHeight = isMobile ? 320 : CAROUSEL_CONFIG.itemHeight;
  const baseRadius = isMobile ? 180 : CAROUSEL_CONFIG.radius;

  const itemCount = items.length;
  const theta = 360 / itemCount;
  
  // Calculate radius: ensure items don't overlap too much
  const calculatedRadius = Math.max(baseRadius, (itemCount * (itemWidth + 20)) / (2 * Math.PI));

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const velocity = info.velocity.x;
    const offset = info.offset.x;
    
    // Determine target rotation
    const rotationChange = (offset / 5) + (velocity / 10); 
    
    let targetRotation = rotation + rotationChange;
    
    // Snap logic
    const snapIndex = Math.round(targetRotation / theta);
    targetRotation = snapIndex * theta;

    setRotation(targetRotation);
  };

  const handleNext = () => {
    setRotation(prev => prev - theta);
  };

  const handlePrev = () => {
    setRotation(prev => prev + theta);
  };

  useEffect(() => {
    controls.start({
      rotateY: rotation,
      transition: { type: "spring", stiffness: 50, damping: 20, mass: 1 }
    });
  }, [rotation, controls]);

  return (
    <div className="relative w-full flex flex-col items-center justify-center py-4 md:py-10">
      
      {/* 3D Scene Container */}
      <div 
        className="scene relative w-full flex items-center justify-center mb-12 md:mb-24"
        style={{ 
          height: itemHeight + 40,
          perspective: isMobile ? '800px' : '1200px' 
        }}
      >
        <motion.div
          className="relative preserve-3d"
          style={{
            width: itemWidth,
            height: itemHeight,
            transformStyle: "preserve-3d",
            cursor: "grab"
          }}
          animate={controls}
          onPanEnd={handleDragEnd}
          whileTap={{ cursor: "grabbing" }}
        >
          {items.map((item, index) => {
            const itemAngle = index * theta;
            return (
              <div
                key={item.id}
                className="absolute left-0 top-0 w-full h-full backface-visible"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${calculatedRadius}px)`,
                }}
              >
                <CarouselCard item={item} />
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Controls - Positioned explicitly below the carousel items with increased spacing */}
      <div className="flex items-center gap-10 z-20">
        <button 
          onClick={handlePrev}
          className="p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all active:scale-95 text-white shadow-[0_0_15px_rgba(0,0,0,0.5)] group"
          aria-label="Previous Item"
        >
          <ChevronLeft size={28} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <div className="h-1 w-16 bg-white/5 rounded-full" />
        <button 
          onClick={handleNext}
          className="p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all active:scale-95 text-white shadow-[0_0_15px_rgba(0,0,0,0.5)] group"
          aria-label="Next Item"
        >
          <ChevronRight size={28} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
      
      {/* Visual Ambient Floor */}
      <div className="absolute bottom-[80px] w-[80%] max-w-[500px] h-[40px] bg-blue-500/10 blur-[60px] rounded-full pointer-events-none -z-10" />
    </div>
  );
};

interface CarouselCardProps {
  item: CarouselItemData;
}

const CarouselCard: React.FC<CarouselCardProps> = ({ item }) => {
  const imageUrl = `https://picsum.photos/seed/${item.id + item.imageKeyword.replace(/\s/g, '')}/400/600`;

  return (
    <div className="group relative w-full h-full rounded-2xl overflow-hidden bg-gray-900 border border-white/10 shadow-2xl transition-all duration-300 select-none">
      {/* Image */}
      <img 
        src={imageUrl} 
        alt={item.title} 
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
        draggable={false}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div 
          className="h-1 w-10 mb-3 rounded-full" 
          style={{ backgroundColor: item.accentColor }}
        />
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight drop-shadow-lg">
          {item.title}
        </h3>
        <p className="text-xs md:text-sm text-gray-300 line-clamp-3 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-tr from-white via-transparent to-transparent pointer-events-none transition-opacity duration-500" />
      
      {/* Border Glow on Hover */}
      <div 
        className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-2xl transition-colors duration-300 pointer-events-none"
      />
    </div>
  );
};

export default Carousel3D;