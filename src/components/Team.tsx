import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import companyData from '../data/company.json';

const Team: React.FC = () => {
  const founder = companyData.founder;

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Fundador
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce al visionario detrás de YupiSoft y su experiencia en desarrollo de software
          </p>
        </div>

        {/* Team Grid */}
        <div className="flex justify-center">
          <div className="max-w-md">
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 text-center">
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {founder.name}
                </h3>
                <p className="text-[#0288D1] font-medium mb-3">
                  {founder.role}
                </p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {founder.bio}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {founder.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gradient-to-r from-[#0288D1]/10 to-[#03ADED]/10 text-[#0288D1] text-xs rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-3">
                  <a
                    href={founder.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-100 rounded-full hover:bg-[#0288D1] hover:text-white transition-colors group/social"
                  >
                    <Linkedin className="h-4 w-4 group-hover/social:scale-110 transition-transform" />
                  </a>
                  <a
                    href={founder.social.twitter}
                    className="p-2 bg-gray-100 rounded-full hover:bg-[#03ADED] hover:text-white transition-colors group/social"
                  >
                    <Twitter className="h-4 w-4 group-hover/social:scale-110 transition-transform" />
                  </a>
                  <a
                    href={founder.social.github}
                    className="p-2 bg-gray-100 rounded-full hover:bg-gray-800 hover:text-white transition-colors group/social"
                  >
                    <Github className="h-4 w-4 group-hover/social:scale-110 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;