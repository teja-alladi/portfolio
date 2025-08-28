import React from 'react';
import { Target, Lightbulb, Trophy, BookOpen } from 'lucide-react';

const About: React.FC = () => {
  const uniqueFeatures = [
    {
      icon: Target,
      title: "Project-First Methodology",
      description: "Every concept is taught through real-world projects, ensuring practical understanding and immediate application."
    },
    {
      icon: Lightbulb,
      title: "Hands-On Learning",
      description: "Students build actual applications from day one, developing portfolios while learning fundamentals."
    },
    {
      icon: Trophy,
      title: "Industry-Ready Skills",
      description: "Focus on modern tools and practices used in real development environments, not just theoretical knowledge."
    },
    {
      icon: BookOpen,
      title: "Personalized Guidance",
      description: "Individual attention to each student's learning pace and career goals with mentorship beyond classes."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose My Training?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I don't just teach coding - I build confident developers through project-based learning that mirrors real-world development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {uniqueFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 group"
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">My Teaching Philosophy</h3>
          <p className="text-lg text-blue-100 max-w-4xl mx-auto leading-relaxed">
            "Learning by doing is the most effective way to master programming. Every student leaves my training with a portfolio of real projects they've built, ready to showcase their skills to employers. I believe in empowering students to become problem-solvers, not just learners."
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              2+ Years Experience
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              800+ Students Trained
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              Project-Based Learning
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;