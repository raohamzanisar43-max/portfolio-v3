import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      icon: '🛡️',
      title: 'Open-Source SOC Architecture',
      description: 'Designed and deployed an Open-Source Security Operation Center (SOC) environment for real-time threat detection and incident response using centralized SIEM platforms (AlienVault OSSIM, Wazuh, Security Onion, Splunk)'
    },
    {
      icon: '🌐',
      title: 'Network Infrastructure Management',
      description: 'Designed and managed comprehensive networking infrastructure including IP addressing, subnets, gateways, and inter-network routing to ensure stable connectivity between security tools, servers, and monitored hosts'
    },
    {
      icon: '🔍',
      title: 'Network Monitoring & Troubleshooting',
      description: 'Performed advanced network troubleshooting and link/host availability monitoring with connectivity testing, path verification, and traffic flow validation to maintain reliable network operations alongside security monitoring'
    },
    {
      icon: '⚡',
      title: 'Intrusion Detection Implementation',
      description: 'Implemented network-based intrusion detection using Suricata (OISF-maintained) and integrated alerts with SIEM for end-to-end security visibility and threat correlation'
    },
    {
      icon: '🔐',
      title: 'Secure Network Infrastructure',
      description: 'Configured secure network infrastructure and traffic control using pfSense by Netgate, including interface segmentation, firewall rules, IP addressing, and routing protocols'
    },
    {
      icon: '🏗️',
      title: 'Virtual Lab Environment',
      description: 'Built a multi-network virtual laboratory and enabled centralized log forwarding from servers, endpoints, firewalls, and sensors to support continuous monitoring and operational visibility'
    },
    {
      icon: '📊',
      title: 'Traffic Analysis & Validation',
      description: 'Performed comprehensive network traffic analysis and attack simulations to validate detection accuracy and delivered scalable, cost-effective security monitoring solutions for limited-budget environments'
    }
  ];

  const certifications = [
    {
      name: 'Certified Graphic Designer',
      issuer: 'Professional Design Institute',
      year: '2021',
      level: 'Advanced'
    },
    {
      name: 'Certified Freelancer',
      issuer: 'Freelance Professionals Association',
      year: '2020',
      level: 'Professional'
    },
    {
      name: 'Network Security Specialist',
      issuer: 'CyberSecurity Institute',
      year: '2023',
      level: 'Specialist'
    },
    {
      name: 'SIEM Platform Administration',
      issuer: 'Security Operations Center',
      year: '2024',
      level: 'Expert'
    }
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">
        {/* Achievements Section */}
        <div className="mb-20">
          <h2 className="section-title">Technical Achievements</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {achievements.map((achievement, index) => (
              <div key={index} className="card group hover:transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-accent-blue mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <h2 className="section-title">Professional Certifications</h2>
          <div className="card">
            <div className="grid gap-4 md:grid-cols-2">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 rounded-lg border border-accent-blue/30 hover:border-accent-blue/60 transition-all duration-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-accent-blue rounded-full flex items-center justify-center text-white font-bold">
                      {cert.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{cert.name}</h4>
                      <p className="text-sm text-gray-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-accent-blue/20 text-accent-blue text-xs rounded-full mb-1">
                      {cert.level}
                    </span>
                    <p className="text-sm text-gray-400">{cert.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
