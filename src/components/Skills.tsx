import React from 'react';
import { Code, Database, Globe, GitBranch } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Globe,
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Code,
      title: "Backend Development", 
      skills: ["Python", "Django", "REST APIs", "Authentication"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Database,
      title: "Database & Storage",
      skills: ["MySQL", "Database Design", "ORM", "Query Optimization"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: GitBranch,
      title: "Tools & Workflow",
      skills: ["Git", "GitHub", "VS Code", "Deployment"],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Tech Stack & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive training across the full development stack with hands-on experience in modern technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 group"
            >
              <div className={`bg-gradient-to-r ${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-4">{category.title}</h3>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg inline-block">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Teaching Approach</h3>
            <p className="text-gray-600 max-w-2xl">
              Each technology is taught through progressively complex projects, starting with basics and building up to full-stack applications. Students learn by building real-world projects that they can showcase in their portfolios.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;