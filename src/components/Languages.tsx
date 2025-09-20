import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGlobe, 
  FaStar, 
  FaCheck 
} from 'react-icons/fa';

const Languages = () => {
  const languages = [
    {
      name: 'English',
      level: 'Fluent',
      proficiency: 95,
      description: 'Professional working proficiency with excellent written and verbal communication skills. Proficient in technical and scientific terminology related to food science and nutrition.',
      flag: '🇬🇧',
      color: 'text-blue-600'
    },
    {
      name: 'Swahili',
      level: 'Native',
      proficiency: 100,
      description: 'Mother tongue with complete fluency in both written and spoken forms. Essential for effective community nutrition education and outreach programs in local communities.',
      flag: '🇰🇪',
      color: 'text-green-600'
    }
  ];

  const getProficiencyColor = (proficiency: number) => {
    if (proficiency >= 90) return 'bg-accent';
    if (proficiency >= 70) return 'bg-accent/80';
    if (proficiency >= 50) return 'bg-accent/60';
    return 'bg-accent/40';
  };

  return (
    <section id="languages" className="section-padding">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Languages</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-body mt-6 max-w-2xl mx-auto">
            Language proficiency that enables effective communication in diverse professional and cultural contexts.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {languages.map((language, index) => (
            <motion.div
              key={language.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 card-hover touch-target"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{language.flag}</div>
                  <div>
                    <h3 className="heading-md text-gray-900 mb-1">
                      {language.name}
                    </h3>
                    <p className={`${language.color} font-medium`}>
                      {language.level}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent">
                    {language.proficiency}%
                  </div>
                  <div className="text-xs text-gray-500">Proficiency</div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mb-6">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${language.proficiency}%` }}
                    transition={{ duration: 1, delay: index * 0.2 + 0.3 }}
                    className={`h-3 rounded-full ${getProficiencyColor(language.proficiency)}`}
                  />
                </div>
              </div>
              
              <p className="text-accent text-xl sm:text-2xl mb-4 leading-relaxed mb-6">
                {language.description}
              </p>
              
              {/* Skills indicators */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Speaking</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-xs ${
                          i < Math.floor(language.proficiency / 20)
                            ? 'text-accent fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Writing</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-xs ${
                          i < Math.floor(language.proficiency / 20)
                            ? 'text-accent fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Reading</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-xs ${
                          i < Math.floor(language.proficiency / 20)
                            ? 'text-accent fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Language benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 bg-gradient-to-r from-accent/5 to-accent/10 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="heading-md mb-4 flex items-center justify-center gap-2">
              <FaGlobe className="text-accent" />
              Language Benefits
            </h3>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheck className="text-accent" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Global Communication</h4>
              <p className="text-sm text-gray-600">Ability to communicate effectively in international settings</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheck className="text-accent" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Cultural Understanding</h4>
              <p className="text-sm text-gray-600">Deep appreciation for diverse cultural contexts</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheck className="text-accent" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Professional Edge</h4>
              <p className="text-sm text-gray-600">Competitive advantage in multicultural work environments</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Languages;
