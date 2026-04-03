import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const fullTitle = "IT & Cybersecurity Professional - Network Engineer";
  const words = fullTitle.split(' ').filter(word => word !== '');

  useEffect(() => {
    let currentWordIndex = 0;
    setDisplayedTitle('');
    setIsComplete(false);

    const interval = setInterval(() => {
      if (currentWordIndex < words.length) {
        const word = words[currentWordIndex];
        setDisplayedTitle(prev => prev === '' ? word : `${prev} ${word}`);
        currentWordIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
      }
    }, 300); // Speed of word appearance (300ms per word)

    return () => clearInterval(interval);
  }, [words]);

  return (
    <section id="home" className="section pt-32 relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover transform scale-105"
          style={{ filter: 'brightness(0.7)' }}
        >
          <source src="/Final (1).mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="container relative z-10">
        <div className="text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-5 text-gradient">Muhammad Shahid Anwar</h1>
          <h2 className={`text-3xl md:text-4xl text-gray-300 mb-8 font-light transition-all duration-500 ${isComplete ? 'text-accent-blue' : ''}`}>
            {displayedTitle}
            <span className={`inline-block w-1 h-8 ml-1 bg-accent-blue ${isComplete ? 'animate-pulse' : 'animate-blink'}`}></span>
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto mb-10 opacity-0 animate-fade-in-up" style={{animationDelay: '2s'}}>
            Experienced IT Professional with a strong background in running companies on cutting-edge technology in Management, 
            Network Infrastructure, Systems Administration, Graphic Design, Web Development & Cyber Security. I bring much 
            hands-on experience in delivering reliable, high-performance IT solutions that support business objectives.
          </p>
          <div className="flex flex-wrap gap-5 justify-center opacity-0 animate-fade-in-up" style={{animationDelay: '2.5s'}}>
            <a href="#contact" className="btn">Get In Touch</a>
            <a href="#projects" className="btn bg-transparent border-2 border-accent-blue hover:bg-accent-blue hover:text-white">View Projects</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
