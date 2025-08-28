import React from 'react';

const Features = () => {
  const featureData = [
    {
      icon: '🎨',
      title: 'Dynamic Styling',
      desc: 'Advanced color transitions and gradient effects that respond to user interactions and scroll position',
    },
    {
      icon: '⚡',
      title: 'Smooth Animations',
      desc: 'Buttery smooth transitions with cubic-bezier easing and hardware-accelerated transforms',
    },
    {
      icon: '📱',
      title: 'Mobile Optimized',
      desc: 'Responsive design that adapts perfectly to any screen size with touch-friendly interactions',
    },
    {
      icon: '🔥',
      title: 'Performance First',
      desc: 'Optimized for speed with efficient CSS animations and minimal JavaScript overhead',
    },
    {
      icon: '🎯',
      title: 'Active States',
      desc: 'Smart navigation highlighting that shows your current section with smooth indicators',
    },
    {
      icon: '✨',
      title: 'Modern Design',
      desc: 'Contemporary aesthetics with glassmorphism effects and carefully crafted typography',
    },
  ];

  return (
    <div className="p-6">
      <div className="flex flex-wrap justify-center gap-6">
        {featureData.map((feature, index) => (
          <div
            key={index}
            className="bg-sky-300 w-full sm:w-[47%] lg:w-[30%] h-[280px] rounded-xl border-2 border-sky-400 flex flex-col items-center justify-center text-center hover:bg-sky-400 hover:scale-105 transition duration-200"
          >
            <h1 className="mb-3 text-[60px]">{feature.icon}</h1>
            <h1 className="text-2xl text-black font-semibold">{feature.title}</h1>
            <p className="text-gray-600 m-4">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
