import React, { useState } from 'react';
import { 
  ChevronRight, 
  Database, 
  Cloud, 
  Zap, 
  TrendingUp, 
  Users, 
  Award, 
  CheckCircle, 
  ArrowRight,
  Play,
  Star,
  Clock,
  DollarSign,
  BookOpen,
  Code,
  BarChart3,
  Target,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedSkillLevel, setSelectedSkillLevel] = useState('beginner');

  const skillLevels = {
    beginner: {
      title: 'Beginner (0-1 year)',
      skills: [
        'SQL & Database Fundamentals',
        'Python/Java Basics',
        'Data Structures & Algorithms',
        'ETL Concepts',
        'Version Control (Git)',
        'Command Line Proficiency'
      ],
      tools: ['MySQL', 'PostgreSQL', 'Python', 'Jupyter Notebooks', 'Git']
    },
    intermediate: {
      title: 'Intermediate (1-3 years)',
      skills: [
        'Advanced SQL & Query Optimization',
        'Big Data Technologies',
        'Cloud Platform Basics',
        'Data Warehouse Design',
        'API Development',
        'Data Modeling'
      ],
      tools: ['Apache Spark', 'Hadoop', 'AWS/GCP/Azure', 'Docker', 'Airflow', 'Kafka']
    },
    advanced: {
      title: 'Advanced (3+ years)',
      skills: [
        'Real-time Data Processing',
        'MLOps & Data Science Integration',
        'System Architecture Design',
        'Performance Optimization',
        'Data Governance',
        'Team Leadership'
      ],
      tools: ['Kubernetes', 'Terraform', 'Snowflake', 'dbt', 'Looker', 'DataBricks']
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Database className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">DataPro Academy</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#roadmap" className="text-gray-700 hover:text-blue-600 transition-colors">Roadmap</a>
              <a href="#skills" className="text-gray-700 hover:text-blue-600 transition-colors">Skills</a>
              <a href="#tools" className="text-gray-700 hover:text-blue-600 transition-colors">Tools</a>
              <a href="#career" className="text-gray-700 hover:text-blue-600 transition-colors">Career Path</a>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Free Masterclass
              </button>
            </nav>

            {/* Mobile menu button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-4">
                <a href="#roadmap" className="text-gray-700 hover:text-blue-600 transition-colors">Roadmap</a>
                <a href="#skills" className="text-gray-700 hover:text-blue-600 transition-colors">Skills</a>
                <a href="#tools" className="text-gray-700 hover:text-blue-600 transition-colors">Tools</a>
                <a href="#career" className="text-gray-700 hover:text-blue-600 transition-colors">Career Path</a>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full">
                  Free Masterclass
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <TrendingUp className="h-4 w-4 mr-2" />
                Updated for 2025
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Data Engineering Roadmap 2025
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Master the skills, tools, and career strategies to become a high-demand data engineer. From zero to $150K+ salary in 12-18 months.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center group">
                  <Play className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Watch Free Masterclass
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
                  Download Roadmap PDF
                </button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  50,000+ students
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 mr-2 text-yellow-500" />
                  4.9/5 rating
                </div>
                <div className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-green-600" />
                  Industry certified
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg inline-block mb-4">
                    <Clock className="h-5 w-5 inline mr-2" />
                    Free 90-min Masterclass
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    "Zero to Data Engineer in 2025"
                  </h3>
                  <p className="text-gray-600">
                    Learn the exact roadmap I used to land a $140K data engineering role
                  </p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Complete 2025 skills roadmap
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    High-paying tools & technologies
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Interview preparation strategies
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Salary negotiation tactics
                  </div>
                </div>

                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-bold text-lg transition-colors">
                  Reserve My Spot (Free)
                </button>
                
                <p className="text-center text-sm text-gray-500 mt-3">
                  Next session: Tomorrow at 2 PM EST
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Demand Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Data Engineering is the Hottest Career in 2025
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The demand for data engineers has grown 35% year-over-year, making it one of the fastest-growing tech roles.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">35%</div>
              <p className="text-gray-600">Annual job growth</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">$145K</div>
              <p className="text-gray-600">Average salary</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">500K+</div>
              <p className="text-gray-600">Open positions</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">12-18</div>
              <p className="text-gray-600">Months to master</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Roadmap Section */}
      <section id="skills" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Complete Skills Roadmap
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow this proven path from beginner to senior data engineer. Each level builds upon the previous one.
            </p>
          </div>

          {/* Skill Level Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 rounded-lg p-1 flex">
              {Object.entries(skillLevels).map(([key, level]) => (
                <button
                  key={key}
                  onClick={() => setSelectedSkillLevel(key)}
                  className={`px-6 py-3 rounded-md font-medium transition-colors ${
                    selectedSkillLevel === key
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {level.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Level Content */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              {skillLevels[selectedSkillLevel].title}
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Skills */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
                  Core Skills
                </h4>
                <div className="space-y-4">
                  {skillLevels[selectedSkillLevel].skills.map((skill, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Code className="h-6 w-6 text-indigo-600 mr-2" />
                  Essential Tools
                </h4>
                <div className="space-y-4">
                  {skillLevels[selectedSkillLevel].tools.map((tool, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white text-sm font-bold">
                          {tool.charAt(0)}
                        </span>
                      </div>
                      <span className="text-gray-700">{tool}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">
                Want the Complete Learning Path?
              </h3>
              <p className="text-blue-100 mb-6">
                Get my step-by-step masterclass showing exactly how to master each skill level in record time.
              </p>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Join Free Masterclass →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Technologies Section */}
      <section id="tools" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              High-Demand Tools & Technologies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Focus on these technologies to maximize your salary potential and job opportunities in 2025.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Apache Spark', category: 'Big Data', demand: 'Very High', salary: '+$25K' },
              { name: 'AWS/GCP/Azure', category: 'Cloud', demand: 'Critical', salary: '+$30K' },
              { name: 'Kubernetes', category: 'DevOps', demand: 'High', salary: '+$20K' },
              { name: 'Apache Kafka', category: 'Streaming', demand: 'Very High', salary: '+$22K' },
              { name: 'dbt', category: 'Transformation', demand: 'Growing', salary: '+$15K' },
              { name: 'Snowflake', category: 'Data Warehouse', demand: 'Hot', salary: '+$28K' }
            ].map((tool, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{tool.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    tool.demand === 'Critical' ? 'bg-red-100 text-red-700' :
                    tool.demand === 'Very High' ? 'bg-orange-100 text-orange-700' :
                    tool.demand === 'Hot' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {tool.demand}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{tool.category}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Salary Impact</span>
                  <span className="text-lg font-bold text-green-600">{tool.salary}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Path Section */}
      <section id="career" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Data Engineering Career Path & Salaries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See exactly how your career and salary will progress as you advance through different levels.
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                title: 'Junior Data Engineer',
                experience: '0-2 years',
                salary: '$85K - $110K',
                responsibilities: ['ETL pipeline development', 'Database maintenance', 'Basic cloud services'],
                skills: ['SQL', 'Python', 'Git', 'Basic AWS']
              },
              {
                title: 'Data Engineer',
                experience: '2-4 years',
                salary: '$110K - $150K',
                responsibilities: ['Complex pipeline architecture', 'Data warehouse design', 'Performance optimization'],
                skills: ['Apache Spark', 'Kafka', 'Docker', 'Advanced SQL']
              },
              {
                title: 'Senior Data Engineer',
                experience: '4-7 years',
                salary: '$150K - $200K',
                responsibilities: ['System architecture', 'Team leadership', 'Cross-functional collaboration'],
                skills: ['Kubernetes', 'Terraform', 'MLOps', 'System design']
              },
              {
                title: 'Staff/Principal Data Engineer',
                experience: '7+ years',
                salary: '$200K - $300K+',
                responsibilities: ['Technical strategy', 'Mentoring', 'Company-wide data initiatives'],
                skills: ['Leadership', 'Architecture', 'Business strategy', 'Innovation']
              }
            ].map((role, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid md:grid-cols-4 gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{role.title}</h3>
                    <p className="text-gray-600">{role.experience}</p>
                    <div className="text-2xl font-bold text-green-600 mt-2">{role.salary}</div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Responsibilities</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {role.responsibilities.map((resp, i) => (
                        <li key={i}>• {resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {role.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Data Engineering Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students who've successfully transitioned to high-paying data engineering roles using our proven roadmap.
          </p>

          <div className="bg-white rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              🔥 Free 90-Minute Masterclass
            </h3>
            <p className="text-gray-600 mb-6">
              "The Complete Data Engineering Roadmap: Zero to $150K in 12-18 Months"
            </p>

            <div className="grid md:grid-cols-2 gap-6 text-left mb-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span>Complete 2025 skills roadmap</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span>High-demand tools & technologies</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span>Real-world project examples</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span>Interview preparation strategies</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span>Salary negotiation tactics</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span>Q&A with industry experts</span>
                </div>
              </div>
            </div>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-bold text-xl transition-all duration-200 transform hover:scale-105 w-full md:w-auto">
              Register for Free Masterclass →
            </button>

            <p className="text-sm text-gray-500 mt-4">
              Next session: Tomorrow at 2 PM EST • Limited spots available
            </p>
          </div>

          <p className="text-blue-100 text-sm">
            🎯 Join 50,000+ students who've already transformed their careers
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Database className="h-8 w-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold">DataPro Academy</span>
              </div>
              <p className="text-gray-400">
                Empowering the next generation of data engineers with practical, industry-relevant training.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Courses</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Beginner Bootcamp</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Advanced Program</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Interview Prep</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career Coaching</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>support@dataproacademy.com</li>
                <li>1-800-DATA-PRO</li>
                <li>Follow us on LinkedIn</li>
                <li>Join our Slack community</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 DataPro Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;