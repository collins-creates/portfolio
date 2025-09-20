import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHandsHelping, 
  FaUsers, 
  FaLightbulb, 
  FaCalendarAlt, 
  FaMapMarkerAlt 
} from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      type: 'volunteer',
      icon: FaHandsHelping,
      title: 'Community Nutrition Volunteer',
      organization: 'Kiambu County Health Department',
      period: 'June 2023 – Present',
      location: 'Kiambu, Kenya',
      description: 'Volunteering with local health initiatives focused on community nutrition education and malnutrition prevention programs. Working alongside public health officers to deliver nutrition education to vulnerable communities.',
      achievements: [
        'Conducted nutrition education sessions for 300+ community members',
        'Assisted in nutritional assessment of 200+ children under 5 years',
        'Developed culturally appropriate nutrition education materials',
        'Participated in monthly community health outreach programs'
      ]
    },
    {
      type: 'project',
      icon: FaLightbulb,
      title: 'Food Safety and Quality Research Project',
      organization: 'JKUAT Food Science Department',
      period: 'January 2024 – May 2024',
      location: 'Juja, Kenya',
      description: 'Research project focused on evaluating food safety practices in local food processing facilities and developing recommendations for improving quality control measures.',
      achievements: [
        'Conducted food safety audits at 5 local food processing units',
        'Developed comprehensive food safety assessment protocols',
        'Presented findings at departmental research symposium',
        'Collaborated with industry partners on implementing safety improvements'
      ]
    },
    {
      type: 'club',
      icon: FaUsers,
      title: 'Active Member, JKUAT Food Science Club',
      organization: 'JKUAT Food Science Students Association',
      period: 'September 2024 – Present',
      location: 'Juja, Kenya',
      description: 'Active participation in university Food Science Club activities, including workshops, seminars, industry networking, and community outreach programs related to food science and nutrition.',
      achievements: [
        'Participated in food innovation and product development workshops',
        'Attended industry guest lectures and networking events',
        'Contributed to club\'s community nutrition education initiatives',
        'Engaged in peer learning and knowledge sharing activities'
      ]
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'volunteer': return 'text-green-600 bg-green-50';
      case 'club': return 'text-blue-600 bg-blue-50';
      case 'project': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <section id="experience" className="section-padding bg-gray-50">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Experience</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-body mt-6 max-w-2xl mx-auto">
            My journey through volunteer work, club memberships, and academic projects that have shaped my professional development.
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-1/2 transform sm:-translate-x-1/2 w-0.5 h-full bg-accent/20" />
          
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:flex-row gap-6 md:gap-0`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 sm:left-1/2 transform sm:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white shadow-lg z-10" />
                
                {/* Content card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`w-full md:w-5/12 bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 card-hover touch-target ${
                    index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${getTypeColor(experience.type)} px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2`}>
                      {React.createElement(experience.icon, { className: "text-sm" })}
                      {experience.type.charAt(0).toUpperCase() + experience.type.slice(1)}
                    </div>
                  </div>
                  
                  <h3 className="heading-md mb-2 text-gray-900">
                    {experience.title}
                  </h3>
                  
                  <p className="text-accent font-medium mb-2">
                    {experience.organization}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-accent" />
                      {experience.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-accent" />
                      {experience.location}
                    </div>
                  </div>
                  
                  <p className="text-body mb-6">
                    {experience.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {experience.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
