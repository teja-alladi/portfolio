import React from 'react';
import { ExternalLink, Github, Star, Users } from 'lucide-react';

const StudentProjects: React.FC = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      student: "Manisha",
      description: "Full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration.",
      tech: ["React", "Django", "MySQL", "Bootstrap"],
      liveUrl: "https://ecommerce-demo.vercel.app",
      githubUrl: "https://github.com/priya/ecommerce-platform",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400",
      featured: true
    },
    {
      title: "Task Management System",
      student: "Nandini",
      description: "Collaborative task management tool with real-time updates, team collaboration features, and progress tracking.",
      tech: ["React", "Django REST", "MySQL"],
      liveUrl: "https://taskmaster-demo.netlify.app",
      githubUrl: "https://github.com/rahul/task-manager",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Social Media Dashboard",
      student: "Vineeth",
      description: "Analytics dashboard for social media management with data visualization and automated reporting features.",
      tech: ["React", "Python", "MySQL", "Chart.js"],
      liveUrl: "https://social-dashboard-demo.vercel.app",
      githubUrl: "https://github.com/anita/social-dashboard",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Learning Management System",
      student: "Vikram Singh",
      description: "Educational platform with course management, video streaming, quizzes, and progress tracking for online learning.",
      tech: ["React", "Django", "MySQL", "Bootstrap"],
      liveUrl: "https://lms-demo.herokuapp.com",
      githubUrl: "https://github.com/vikram/lms-platform",
      image: "https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Restaurant Management",
      student: "Meera Patel",
      description: "Complete restaurant management system with order processing, inventory tracking, and customer management.",
      tech: ["React", "Django", "MySQL"],
      liveUrl: "https://restaurant-mgmt-demo.netlify.app",
      githubUrl: "https://github.com/meera/restaurant-system",
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Blog Platform",
      student: "Amit Kumar",
      description: "Modern blogging platform with rich text editor, comment system, and user profiles with responsive design.",
      tech: ["React", "Django", "MySQL", "TailwindCSS"],
      liveUrl: "https://blog-platform-demo.vercel.app",
      githubUrl: "https://github.com/amit/blog-platform",
      image: "https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Student Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real projects built by my students during their training journey. Each project represents months of learning, problem-solving, and growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden group ${
                project.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>Featured</span>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-600">{project.student}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex-1 justify-center"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-900 transition-colors flex-1 justify-center"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Project-Based Learning Results</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">250+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              {/* <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">85%</div>
                <div className="text-gray-600">Job Placement Rate</div>
              </div> */}
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
                <div className="text-gray-600">Student Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentProjects;