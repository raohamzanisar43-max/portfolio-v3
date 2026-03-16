import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="card">
          <h3 className="text-accent-blue text-2xl mb-5">Professional Background</h3>
          <p className="leading-relaxed mb-5 text-gray-300">
            As a dedicated and enthusiastic BS IT student with a strong foundation in Information Technology, 
            I possess a diverse skill set in programming, database management, and software development. 
            Proficient in languages such as C#, HTML, Java, Python, C# and C++. I have successfully completed 
            multiple projects that demonstrate my ability to apply theoretical knowledge to practical applications.
          </p>
          <p className="leading-relaxed mb-5 text-gray-300">
            My coursework has provided me with a deep understanding of cyber security, network security, 
            web development, AI, and data structures. I am particularly passionate about cybersecurity in the IT industry.
          </p>
          <h3 className="text-accent-blue text-2xl mb-5 mt-8">Creative Expertise</h3>
          <p className="leading-relaxed text-gray-300">
            Certified 3-year experienced Graphic Designer with expertise in Children Book Illustrations, 
            Image Retouching and Enhancing, Graphic Motions, Video Editing & Voice Editing. UI/UX Designer 
            specializing in Figma and user-centered design approaches, focusing on high-quality deliverables.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
