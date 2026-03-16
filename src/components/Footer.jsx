import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark-secondary border-t border-white/10 py-8">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-accent-blue mb-2">Muhammad Shahid Anwar</h3>
            <p className="text-gray-400">Experienced IT Professional | Cybersecurity Specialist | UI/UX Designer</p>
          </div>
          
          <div className="flex gap-6">
            <a href="mailto:shahidanwarbk786@gmail.com" className="text-gray-400 hover:text-accent-blue transition-colors">
              <FaEnvelope className="text-2xl" />
            </a>
            <a href="https://linkedin.com/in/muhammad-shahid-anwar-73ml830233" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors">
              <FaLinkedin className="text-2xl" />
            </a>
            <a href="tel:+923088762273" className="text-gray-400 hover:text-accent-blue transition-colors">
              <FaPhone className="text-2xl" />
            </a>
            <a href="https://www.msa.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors">
              <FaGithub className="text-2xl" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Muhammad Shahid Anwar. All rights reserved. | Islamabad, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
