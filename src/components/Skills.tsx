import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaShieldAlt, 
  FaChartLine, 
  FaFlask, 
  FaMicrosoft, 
  FaUsers, 
  FaBrain 
} from 'react-icons/fa';

const Skills = () => {
    const skills = [
    {
      icon: FaShieldAlt,
      title: 'Food Safety & Quality',
      description: 'HACCP, GMP, food safety regulations, quality assurance protocols',
      color: 'text-blue-600',
    },
    {
      icon: FaChartLine,
      title: 'Nutritional Analysis',
      description: 'Nutritional content analysis, dietary assessment, nutritional planning',
      color: 'text-green-600',
    },
    {
      icon: FaFlask,
      title: 'Laboratory Skills',
      description: 'Food chemistry, microbiology, sensory evaluation, lab equipment operation',
      color: 'text-purple-600',
    },
    {
      icon: FaMicrosoft,
      title: 'Technical Skills',
      description: 'Microsoft Office Suite, data analysis, research methodology, technical writing',
      color: 'text-orange-600',
    },
    {
      icon: FaBrain,
      title: 'Analytical Skills',
      description: 'Critical thinking, problem-solving, data interpretation, research analysis',
      color: 'text-red-600',
    },
    {
      icon: FaUsers,
      title: 'Interpersonal Skills',
      description: 'Team collaboration, communication, leadership, project management',
      color: 'text-indigo-600',
    },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-body mt-6 max-w-2xl mx-auto">
            A comprehensive overview of my technical and soft skills developed through academic studies and practical experiences.
          </p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 card-hover touch-target"
            >
              <div className={`${skill.color} mb-4`}>
                {React.createElement(skill.icon as React.ComponentType<any>, { className: "text-3xl sm:text-4xl" })}
              </div>
              
              <h3 className="heading-md mb-3 text-gray-900">
                {skill.title}
              </h3>
              
              <p className="text-body text-sm leading-relaxed responsive-text">
                {skill.description}
              </p>
              
              {/* Progress indicator */}
              <div className="mt-6">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className="bg-accent h-2 rounded-full"
                    style={{ width: `${85 - index * 5}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Skills summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 bg-gray-50 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-accent mb-2">6+</div>
              <div className="text-sm text-gray-600">Core Skills</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">3+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <div className="text-sm text-gray-600">Dedication</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
