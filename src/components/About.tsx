import { motion } from 'framer-motion';

const About = () => {
  const aboutText = `I am a dedicated and passionate Food Science and Nutrition student at Jomo Kenyatta University of Agriculture and Technology (JKUAT), with a strong academic foundation and practical experience in food safety, quality assurance, and nutritional analysis. My journey in food science is driven by a deep commitment to improving public health through innovative food solutions and evidence-based nutrition practices.

Throughout my academic career, I have developed expertise in food chemistry, microbiology, processing technology, and sensory evaluation. I have hands-on experience with laboratory techniques, quality control protocols, and food safety management systems. My analytical thinking and problem-solving skills have been honed through both coursework and practical applications.

I am particularly passionate about the intersection of food technology and public health, believing that proper nutrition is fundamental to community well-being. My goal is to contribute to addressing global nutrition challenges, improving food security, and advancing food quality standards in Kenya and beyond. I am committed to continuous learning and professional development in the dynamic field of food science and nutrition.`;

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <p className="text-body text-lg leading-relaxed">
              {aboutText}
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-white rounded-lg shadow-sm card-hover"
              >
                <div className="text-3xl font-bold text-accent mb-2">Food Science</div>
                <div className="text-sm text-gray-600">Specialization</div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-white rounded-lg shadow-sm card-hover"
              >
                <div className="text-3xl font-bold text-accent mb-2">JKUAT</div>
                <div className="text-sm text-gray-600">University</div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-white rounded-lg shadow-sm card-hover"
              >
                <div className="text-3xl font-bold text-accent mb-2">Kenya</div>
                <div className="text-sm text-gray-600">Location</div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-white rounded-lg shadow-sm card-hover"
              >
                <div className="text-3xl font-bold text-accent mb-2">Student</div>
                <div className="text-sm text-gray-600">Status</div>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-accent/10 to-accent/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium">Collins Muguro Gicheru</p>
                <p className="text-sm text-gray-500">Food Science & Nutrition</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
