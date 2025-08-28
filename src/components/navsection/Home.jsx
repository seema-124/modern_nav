import React from "react";

const Home = ({aboutRef, FeaturesRef}) => {

  const handleScroll = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
    };
    
  return (

    <div className="relative w-full h-screen overflow-hidden px-4 sm:px-6 lg:px-0">
        <video className="absolute top-0 left-0 w-full h-full object-cover -z-20"
        src="/img-2.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/10 z-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-screen text-center">
       <h1 className="text-sky-400 font-semibold sm:text-4xl lg:text-5xl lg:mt-[10%] leading-tight">Next-Gen <span className="text-sky-500">Navigation</span></h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-white max-w-2xl text-center mt-4">
          Experience cutting-edge design with smooth animations and interactive
          elements
        </p>
        <br />
        <div className="flex flex-col sm:flex-row sm:mt-2 items-center justify-center gap-6 lg:mt-6">
            <button onClick={() => handleScroll(FeaturesRef)} className="duration-300 hover:bg-sky-500 hover:scale-105 bg-sky-400 px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base text-center cursor-pointer transition rounded-full" >
                Explore Features
            </button>
            <button onClick={() => handleScroll(aboutRef)} className="duration-300 hover:text-white hover:bg-blue-400 hover:scale-105 bg-transparent border-2 border-sky-400 px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base text-center text-sky-500 cursor-pointer transition rounded-full">
                Learn More
            </button>
        </div>
      </div>
      </div>
  );
};

export default Home;
