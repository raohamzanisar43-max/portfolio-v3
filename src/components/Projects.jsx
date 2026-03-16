import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Firewall Configuration and Network Security',
      description: 'Installed and configured firewall to protect the network from unauthorized access. Created security rules and filters traffic to prevent cyber threats, ensuring robust network protection.',
      tech: ['Firewall', 'Network Security', 'Security Rules', 'Traffic Filtering', 'Cyber Threat Protection']
    },
    {
      title: 'Network Monitoring System',
      description: 'Focused on monitoring network devices such as routers, switches, and servers. Implemented tools to track network performance, detect downtime, and send alerts for device failures.',
      tech: ['Nagios', 'Zabbix', 'PRTG', 'Network Monitoring', 'Performance Tracking', 'Alert Systems']
    },
    {
      title: 'Enterprise Network Design',
      description: 'Designed complete network infrastructure for organization including IP addressing planning, router and switch configuration, and VLAN implementation for stable and efficient network.',
      tech: ['Network Design', 'IP Addressing', 'Router Configuration', 'Switch Configuration', 'VLANs', 'Network Infrastructure']
    },
    {
      title: 'Network Security and Intrusion Detection',
      description: 'Implemented system to monitor network traffic and detect suspicious activities. Configured packet analysis tools to identify threats, unauthorized access, and abnormal traffic patterns.',
      tech: ['Snort', 'Suricata', 'Intrusion Detection', 'Packet Analysis', 'Security Monitoring', 'Threat Detection']
    },
    {
      title: 'VPN Setup Project',
      description: 'Configured Virtual Private Network for secure remote access to company internal network. Set up VPN servers, authentication protocols, and encryption for secure remote communication.',
      tech: ['VPN Configuration', 'Remote Access', 'Network Security', 'Authentication', 'Encryption Protocols', 'Secure Communication']
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, index) => (
            <div key={index} className="card">
              <h3 className="text-accent-blue text-xl mb-4">{project.title}</h3>
              <p className="text-gray-300 leading-relaxed mb-5">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="bg-accent-blue/20 text-accent-blue px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
