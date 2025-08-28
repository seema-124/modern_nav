import React, { useState } from "react";

const Navbar = ({ homeRef, featuresRef, aboutRef, contactRef }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false); // close menu after clicking
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-slate-900 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-blue-400 font-bold text-3xl">🚀 ModernNav</h1>

        {/* Hamburger Icon for mobile */}
        <div className="sm:hidden w-12 flex justify-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden sm:block">
          <ul className="flex gap-8 text-white font-medium">
            <li className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer hover:scale-110 duration-100">
              <button onClick={() => handleScroll(homeRef)}>Home</button>
            </li>
            <li className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer hover:scale-110 duration-100">
              <button onClick={() => handleScroll(featuresRef)}>
                Features
              </button>
            </li>
            <li className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer hover:scale-110 duration-100">
              <button onClick={() => handleScroll(aboutRef)}>About</button>
            </li>
            <li className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer hover:scale-110 duration-100">
              <button onClick={() => handleScroll(contactRef)}>Contact</button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <nav className="sm:hidden mt-4">
          <ul className="flex flex-col gap-3 text-white font-medium">
            <li
              className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer"
              onClick={() => handleScroll(homeRef)}
            >
              Home
            </li>
            <li
              className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer"
              onClick={() => handleScroll(featuresRef)}
            >
              Features
            </li>
            <li
              className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer"
              onClick={() => handleScroll(aboutRef)}
            >
              About
            </li>
            <li
              className="hover:bg-sky-500 p-3 rounded-xl cursor-pointer"
              onClick={() => handleScroll(contactRef)}
            >
              Contact
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default Navbar;
