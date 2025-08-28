import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Home from './components/navsection/Home';
import Features from './components/navsection/Features';
import About from './components/navsection/About';
import Contact from './components/navsection/Contact';

const App = () => {

  const homeRef = useRef(null);    //useRef hooks
  const featuresRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  return (
    <div>
      <Navbar                               // Pass refs to Navbar
        homeRef={homeRef} 
        featuresRef={featuresRef}       
        aboutRef={aboutRef} 
        contactRef={contactRef}
      />
      
      <div ref={homeRef}><Home aboutRef={aboutRef} FeaturesRef={featuresRef} /></div>               
      <div ref={featuresRef}><Features /></div>       
      <div ref={aboutRef}><About /></div>
      <div ref={contactRef}><Contact /></div> 
    </div>
  );
};

export default App;
