import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaAward, 
  FaCertificate, 
  FaStar, 
  FaCalendarAlt,
  FaTrophy 
} from 'react-icons/fa';

const Awards = () => {
  const awards = [
    {
      type: 'certificate',
      icon: FaCertificate,
      title: 'Food Safety and Quality Management Certification',
      issuer: 'Kenya Bureau of Standards (KEBS)',
      date: 'June 2023',
      description: 'Comprehensive certification covering HACCP principles, food safety management systems, quality control protocols, and regulatory compliance in food processing.',
      skills: ['HACCP', 'Food Safety', 'Quality Assurance', 'Regulatory Compliance']
    },
    {
      type: 'certificate',
      icon: FaCertificate,
      title: 'Nutrition Education and Counseling Certification',
      issuer: 'Kenya Nutritionists and Dieticians Institute (KNDI)',
      date: 'March 2024',
      description: 'Professional certification in nutrition assessment, dietary counseling, and community nutrition education programs.',
      skills: ['Nutrition Assessment', 'Dietary Counseling', 'Community Education', 'Public Health']
    },
    {
      type: 'award',
      icon: FaAward,
      title: 'Best Research Project Presentation',
      issuer: 'JKUAT Food Science Department',
      date: 'May 2024',
      description: 'Recognized for outstanding research presentation on food safety practices in local food processing facilities.',
      skills: ['Research', 'Presentation Skills', 'Food Safety', 'Quality Control']
    },
    {
      type: 'certificate',
      icon: FaCertificate,
      title: 'First Aid and Emergency Response Certification',
      issuer: 'Kenya Red Cross Society',
      date: 'November 2022',
      description: 'Training in first aid procedures, CPR techniques, and emergency response protocols for community health settings.',
      skills: ['First Aid', 'CPR', 'Emergency Response', 'Community Health']
    },
    {
      type: 'certificate',
      icon: FaCertificate,
      title: 'Microsoft Azure AI Skills Certification',
      issuer: 'Microsoft',
      date: '2024',
      description: 'Comprehensive certification covering Azure AI services, machine learning fundamentals, and AI implementation in cloud environments.',
      skills: ['Azure AI', 'Machine Learning', 'Cloud Computing', 'AI Services']
    },
    {
      type: 'certificate',
      icon: FaCertificate,
      title: 'Introduction to Generative AI',
      issuer: 'Microsoft',
      date: '2024',
      description: 'Foundational course on generative AI concepts, applications, and ethical considerations in AI development.',
      skills: ['Generative AI', 'AI Concepts', 'AI Ethics', 'Technology Trends']
    },
    {
      type: 'certificate',
      icon: FaCertificate,
      title: 'Laboratory Safety Certification',
      issuer: 'JKUAT Laboratory Management',
      date: '2022',
      description: 'Training in laboratory safety protocols, equipment handling, and waste management.',
      skills: ['Lab Safety', 'Equipment Handling', 'Waste Management', 'Protocols']
    },
    {
      type: 'trophy',
      icon: FaTrophy,
      title: 'Community Service Award',
      issuer: 'JKUAT Student Affairs',
      date: '2023',
      description: 'Awarded for exceptional commitment to community nutrition education and volunteer work.',
      skills: ['Community Service', 'Leadership', 'Nutrition Education', 'Volunteerism']
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'certificate': return 'text-blue-600 bg-blue-50';
      case 'award': return 'text-yellow-600 bg-yellow-50';
      case 'recognition': return 'text-purple-600 bg-purple-50';
      case 'trophy': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <section id="awards" className="section-padding bg-gray-50">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Awards & Certifications</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-body mt-6 max-w-2xl mx-auto">
            Recognition of my achievements, certifications, and contributions to the field of Food Science and Nutrition.
          </p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 card-hover touch-target flow-hidden"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${getTypeColor(award.type)} p-3 rounded-lg`}>
                    {React.createElement(award.icon as React.ComponentType<any>, { className: "text-2xl" })}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <FaCalendarAlt className="text-accent" />
                    {award.date}
                  </div>
                </div>
                
                <h3 className="heading-md mb-2 text-gray-900">
                  {award.title}
                </h3>
                
                <p className="text-accent font-medium text-sm">
                  {award.issuer}
                </p>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <p className="text-body text-sm sm:text-accent text-xl sm:text-2xl mb-4 leading-relaxed">
                  {award.description}
                </p>
                
                {/* Skills tags */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 text-sm">
                    Key Skills:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {award.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
        >
          <div className="text-center mb-8">
            <h3 className="heading-md mb-4">Achievement Overview</h3>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">6</div>
              <div className="text-sm text-gray-600">Total Awards</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">3</div>
              <div className="text-sm text-gray-600">Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">2</div>
              <div className="text-sm text-gray-600">Years Active</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">15+</div>
              <div className="text-sm text-gray-600">Skills Validated</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;
