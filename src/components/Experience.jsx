import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Technical Compliance Leader',
      company: 'MARS 0.2 (BPO), Islamabad',
      period: '1 Year',
      description: 'Provide exceptional customer service by assisting US clients with insurance needs. Implemented quality checks for compliance and ethical standards. Identified and addressed compliance risks in customer communications and data handling processes.'
    },
    {
      title: 'Cyber Security Specialist',
      company: 'NECOP, Islamabad',
      period: '1 Year',
      description: 'Gained hands-on experience in Security Operations Center (SOC) operations, focusing on real-time threat monitoring, analysis, and incident response. Monitored network security logs using SIEM tools, identifying potential security threats.'
    },
    {
      title: 'Graphic Designer & UI/UX Designer',
      company: 'Freelance',
      period: '3 Years',
      description: 'Certified 3-year experienced Graphic Designer with expertise in Children Book Illustrations, Image Retouching, Graphic Motions, Video Editing & Voice Editing. UI/UX Designer specializing in Figma and user-centered design.'
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="relative py-5">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-10 mb-10">
              <div className="absolute left-0 top-0 bottom-10 w-0.5 bg-accent-blue"></div>
              <div className="absolute left-[-6px] top-1.5 w-3.5 h-3.5 bg-accent-blue rounded-full border-4 border-dark-primary"></div>
              <div className="card">
                <div className="text-accent-blue font-semibold mb-2">{exp.period}</div>
                <h3 className="text-xl mb-2">{exp.title}</h3>
                <div className="text-gray-300 mb-2">{exp.company}</div>
                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
