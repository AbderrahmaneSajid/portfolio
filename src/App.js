import React from 'react';
// components
import Banner from './components/Banner';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Languages from './components/Languages';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Experience from './components/Experience';
import Work from './components/Work';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className='min-h-screen overflow-x-clip bg-[#0b1120] text-slate-100'>
      <Header />
      <Banner />
      <About />
      <Experience />
      <Education />
      <Work />
      <Skills />
      <Certificates />
      <Languages />
      <Contact />
      <div className='h-[30px] lg:h-[80px]'></div> 
    </div>
  );
};

export default App;
