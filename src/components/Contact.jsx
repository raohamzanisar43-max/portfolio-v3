import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <div className="card flex items-center gap-4 hover:border-accent-blue transition-all duration-300">
            <FaPhone className="text-accent-blue text-2xl" />
            <div>
              <h4 className="font-semibold">Phone</h4>
              <p className="text-gray-300">+92 308 8762273</p>
              <p className="text-gray-300">+92 347 8762273</p>
            </div>
          </div>
          <div className="card flex items-center gap-4 hover:border-accent-blue transition-all duration-300">
            <FaEnvelope className="text-accent-blue text-2xl" />
            <div>
              <h4 className="font-semibold">Email</h4>
              <a href="mailto:shahidanwarbk786@gmail.com" className="text-gray-300 hover:text-accent-blue transition-colors">
                shahidanwarbk786@gmail.com
              </a>
            </div>
          </div>
          <div className="card flex items-center gap-4 hover:border-accent-blue transition-all duration-300">
            <FaMapMarkerAlt className="text-accent-blue text-2xl" />
            <div>
              <h4 className="font-semibold">Location</h4>
              <p className="text-gray-300">Islamabad, Pakistan</p>
            </div>
          </div>
          <div className="card flex items-center gap-4 hover:border-accent-blue transition-all duration-300">
            <FaLinkedin className="text-accent-blue text-2xl" />
            <div>
              <h4 className="font-semibold">LinkedIn</h4>
              <a href="https://linkedin.com/in/muhammad-shahid-anwar-73ml830233" target="_blank" rel="noopener noreferrer" className="text-gray-300 text-sm hover:text-accent-blue transition-colors">
                linkedin.com/in/muhammad-shahid-anwar-73ml830233
              </a>
            </div>
          </div>
          <div className="card flex items-center gap-4 hover:border-accent-blue transition-all duration-300">
            <FaGithub className="text-accent-blue text-2xl" />
            <div>
              <h4 className="font-semibold">Website</h4>
              <p className="text-gray-300">www.msa.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
