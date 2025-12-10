import React, { useState } from 'react';
import Carousel3D from './components/Carousel3D';
import { INITIAL_ITEMS } from './constants';
import { CarouselItemData } from './types';

const App: React.FC = () => {
  const [items] = useState<CarouselItemData[]>(INITIAL_ITEMS);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative overflow-x-hidden">
      
      {/* Background Ambient Effects */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-[800] tracking-widest bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 uppercase drop-shadow-2xl">
          IMPACT TECH
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center py-4">
        
        {/* 3D Carousel Wrapper */}
        <div className="w-full max-w-[1400px] mx-auto overflow-visible px-2">
             <Carousel3D items={items} />
        </div>

        {/* Footer/Info */}
        <div className="w-full text-center pb-8 mt-8 pointer-events-none">
          <p className="text-gray-600 text-xs md:text-sm tracking-wider uppercase">
             {items.length} Items • Drag to Rotate
          </p>
        </div>
      </main>

    </div>
  );
};

export default App;