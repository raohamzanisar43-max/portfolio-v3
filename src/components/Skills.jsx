import React from 'react';
import { FaPalette, FaCode, FaShieldAlt, FaNetworkWired } from 'react-icons/fa';

const Skills = () => {
  const skills = [
    { 
      name: 'Graphic Design', 
      icon: <FaPalette className="text-4xl" />, 
      items: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe After Effects', 'Adobe Premiere Pro', 'Adobe Audition', 'Camtasia Studio'] 
    },
    { 
      name: 'Web Development', 
      icon: <FaCode className="text-4xl" />, 
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'UI/UX Design', 'Figma', 'VS Code'] 
    },
    { 
      name: 'Cybersecurity', 
      icon: <FaShieldAlt className="text-4xl" />, 
      items: ['SIEM Tools', 'Network Security', 'Threat Intelligence', 'SOC Operations', 'Risk Management', 'Snort', 'Suricata'] 
    },
    { 
      name: 'IT Infrastructure', 
      icon: <FaNetworkWired className="text-4xl" />, 
      items: ['Network Administration', 'Systems Administration', 'IT Management', 'Technical Support', 'Nagios', 'Zabbix', 'PRTG', 'Postman'] 
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {skills.map((skill, index) => (
            <div key={index} className="card text-center hover:border-accent-blue transition-all duration-300">
              <div className="text-accent-blue mb-4 flex justify-center">{skill.icon}</div>
              <h3 className="text-lg mb-4">{skill.name}</h3>
              <div className="text-left">
                {skill.items.map((item, idx) => (
                  <div key={idx} className="bg-accent-blue/10 p-2 m-1 rounded text-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
