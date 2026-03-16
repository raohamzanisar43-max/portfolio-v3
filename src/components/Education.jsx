import React from 'react';

const Education = () => {
  const education = [
    {
      degree: 'BS Information Technology',
      institution: 'Bhauddin Zakariya University Multan',
      period: '2020-2024'
    },
    {
      degree: 'Intermediate',
      institution: 'Punjab College of Science Fateh Pur (Layyah)',
      period: '2018-2020',
      affiliation: 'Board of Intermediate & Secondary Education, Dera Ghazi Khan (Pakistan)'
    },
    {
      degree: 'Matriculation',
      institution: 'Government High School Chak No. 72/ML (Bhakkar)',
      period: '2016-2018',
      affiliation: 'Board of Intermediate & Secondary Education, Sargodha (Pakistan)'
    }
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="relative py-5">
          {education.map((edu, index) => (
            <div key={index} className="relative pl-10 mb-10">
              <div className="absolute left-0 top-0 bottom-10 w-0.5 bg-accent-blue"></div>
              <div className="absolute left-[-6px] top-1.5 w-3.5 h-3.5 bg-accent-blue rounded-full border-4 border-dark-primary"></div>
              <div className="card">
                <div className="text-accent-blue font-semibold mb-2">{edu.period}</div>
                <h3 className="text-xl mb-2">{edu.degree}</h3>
                <div className="text-gray-300 mb-2">{edu.institution}</div>
                {edu.affiliation && <p className="text-gray-400 text-sm">{edu.affiliation}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
