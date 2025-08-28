import React from "react";

const About = () => {
  return (
    <div className="text-center bg-gray-200 mt-20 pb-10 px-4">
      <h1 className="text-cyan-900 font-semibold text-[40px] sm:text-[50px] p-8 sm:p-12">
        About This Experience
      </h1>

      <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-0">
        {/* Text Section */}
        <p className="lg:w-[50%] text-lg text-start text-gray-500 font-sans px-2">
          This modern landing page showcases the latest in web design trends
          with an interactive navigation system that transforms as you explore.
          Built with performance and user experience in mind, every animation
          and transition is carefully crafted to provide smooth, delightful
          interactions.
          <br />
          <br />
          The navigation adapts to your scrolling behavior, changing colors and
          styles to maintain perfect visibility and aesthetic appeal throughout
          your journey on the page.
        </p>

        {/* Stats Section */}
        <div className="flex flex-wrap justify-center gap-6 mt-6 lg:mt-0">
          <div className="bg-white px-10 py-8 rounded-xl text-center w-[220px]">
            <h1 className="text-sky-400 font-semibold text-4xl">100%</h1>
            <h2 className="text-gray-600 font-semibold">Responsive</h2>
          </div>
          <div className="bg-white px-10 py-8 rounded-xl text-center w-[220px]">
            <h1 className="text-sky-400 font-semibold text-4xl">60fps</h1>
            <h2 className="text-gray-600 font-semibold">Smooth Animations</h2>
          </div>
          <div className="bg-white px-10 py-8 rounded-xl text-center w-[220px]">
            <h1 className="text-sky-400 font-semibold text-4xl">0ms</h1>
            <h2 className="text-gray-600 font-semibold">Load Delay</h2>
          </div>
          <div className="bg-white px-10 py-8 rounded-xl text-center w-[220px]">
            <h1 className="text-sky-400 font-semibold text-4xl">∞</h1>
            <h2 className="text-gray-600 font-semibold">Possibilities</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
