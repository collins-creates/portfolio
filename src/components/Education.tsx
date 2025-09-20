import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGraduationCap, 
  FaBook, 
  FaCalendarAlt, 
  FaMapMarkerAlt,
  FaCheck 
} from 'react-icons/fa';

const Education = () => {
  const education = [
    {
      level: 'University',
      degree: 'Bachelor of Science in Food Science and Nutrition',
      institution: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
      period: 'September 2024 – December 2028',
      location: 'Juja, Kenya',
      status: 'Ongoing',
      coursework: [
        'Food Chemistry and Analysis',
        'Human Nutrition',
        'Food Microbiology',
        'Food Processing Technology',
        'Quality Assurance and Control',
        'Food Safety and Hygiene',
        'Sensory Evaluation of Foods',
        'Nutritional Biochemistry',
        'Food Engineering Principles',
        'Research Methodology'
      ]
    },
    {
      level: 'Secondary',
      degree: 'Kenya Certificate of Secondary Education (KCSE)',
      institution: 'Gikuni Secondary School',
      period: 'January 2018 – November 2022',
      location: 'Kenya',
      status: 'Completed',
      coursework: [
        'Biology',
        'Chemistry',
        'Mathematics',
        'Physics',
        'English',
        'Kiswahili'
      ],
      grade: 'Mean Grade: B'
    },
    {
      level: 'Primary',
      degree: 'Kenya Certificate of Primary Education (KCPE)',
      institution: 'Wangige Primary School',
      period: 'January 2015 – November 2018',
      location: 'Kenya',
      status: 'Completed',
      coursework: [
        'Mathematics',
        'English',
        'Kiswahili',
        'Science',
        'Social Studies',
        'Religious Education'
      ],
      grade: 'Score: 250+ marks'
    },
    {
      level: 'Primary',
      degree: 'Kenya Certificate of Primary Education (KCPE)',
      institution: 'Penicage Primary School',
      period: 'January 2011 – November 2015',
      location: 'Kiambu, Kenya',
      status: 'Completed',
      coursework: [
        'Mathematics',
        'English',
        'Kiswahili',
        'Science',
        'Social Studies',
        'Religious Education'
      ]
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'University': return 'text-purple-600 bg-purple-50';
      case 'Secondary': return 'text-blue-600 bg-blue-50';
      case 'Primary': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <section id="education" className="section-padding">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-body mt-6 max-w-2xl mx-auto">
            My academic journey from primary education through university studies in Food Science and Nutrition.
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-accent/20" />
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative flex items-start gap-8"
              >
                {/* Timeline dot */}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white rounded-full border-4 border-accent shadow-lg flex items-center justify-center">
                    <FaGraduationCap className="text-accent text-xl" />
                  </div>
                </div>
                
                {/* Content card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 card-hover touch-target"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className={`${getLevelColor(edu.level)} px-3 py-1 rounded-full text-sm font-medium`}>
                      {edu.level}
                    </div>
                    <div className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {edu.status}
                    </div>
                  </div>
                  
                  <h3 className="heading-md mb-2 text-gray-900">
                    {edu.degree}
                  </h3>
                  
                  <p className="text-accent text-xl sm:text-2xl mb-4">
                    {edu.institution}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-accent" />
                      {edu.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-accent" />
                      {edu.location}
                    </div>
                    {edu.grade && (
                      <div className="flex items-center gap-1">
                        <FaBook className="text-accent" />
                        {edu.grade}
                      </div>
                    )}
                  </div>
                  
                  {edu.coursework && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <FaBook className="text-accent" />
                        Key Coursework:
                      </h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        {edu.coursework.map((course, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <FaCheck className="text-accent text-xs flex-shrink-0" />
                            {course}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Education summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 bg-gradient-to-r from-accent/5 to-accent/10 rounded-2xl p-8"
        >
          <div className="text-center">
            <h3 className="heading-md mb-4">Academic Excellence</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">10+</div>
                <div className="text-sm text-gray-600">Years of Education</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">20+</div>
                <div className="text-sm text-gray-600">Relevant Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">B</div>
                <div className="text-sm text-gray-600">KCSE Grade</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
