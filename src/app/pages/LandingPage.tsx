
import { Link } from 'react-router';
import { 
  Brain, 
  Target, 
  TrendingUp, 
  ListChecks, 
  FolderOpen, 
  Briefcase,
  CheckCircle,
  ArrowRight,
  Building2,
  Users,
  Star
} from 'lucide-react';

export function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: 'AI Career Assessment',
      description: 'Take our intelligent assessment to discover your unique career persona and strengths'
    },
    {
      icon: Target,
      title: 'Personalized Roadmap',
      description: 'Get a custom learning path tailored to your goals and skill level'
    },
    {
      icon: TrendingUp,
      title: 'Skill Gap Analysis',
      description: 'Identify and track the skills you need to reach your career goals'
    },
    {
      icon: ListChecks,
      title: 'Micro Tasks',
      description: 'Build real-world experience through bite-sized practical projects'
    },
    {
      icon: FolderOpen,
      title: 'Auto Portfolio',
      description: 'Automatically generate a professional portfolio from your completed work'
    },
    {
      icon: Briefcase,
      title: 'Internship Matching',
      description: 'AI-powered matching with internships that fit your skills and goals'
    }
  ];

  const steps = [
    { number: 1, title: 'Take AI Assessment', description: 'Answer questions to help us understand you' },
    { number: 2, title: 'Get Persona', description: 'Receive your unique career profile' },
    { number: 3, title: 'View Roadmap', description: 'See your personalized learning path' },
    { number: 4, title: 'Do Micro Tasks', description: 'Complete practical projects' },
    { number: 5, title: 'Apply for Internships', description: 'Get matched with opportunities' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Computer Science Student',
      text: 'SkillMatch+ helped me land my dream internship! The AI assessment was spot-on and the roadmap guided me perfectly.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Career Switcher',
      text: 'The micro-tasks feature is brilliant. I built a strong portfolio while learning, and companies loved it!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Recent Graduate',
      text: 'The internship matching saved me so much time. I got matched with roles that perfectly fit my skills.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">SkillMatch+</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors">
              Sign In
            </Link>
            <Link to="/showcase" className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors">
              Platform Demo
            </Link>
            <Link 
              to="/register" 
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              SkillMatch+ — Smart Career Path, Skills, and Internship Matching
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              AI-powered assessment, learning roadmap, portfolio creation, and internship matching.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/register" 
                className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/student/assessment" 
                className="px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                Take Assessment
              </Link>
            </div>
          </div>
          <div className="relative">
            <img 
              src="/images/Gemini_Generated_Image_v9qbkcv9qbkcv9qb.png"
              alt="Career Development" 
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-gray-600">Powerful features to accelerate your career journey</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Your journey to the perfect internship in 5 simple steps</p>
          </div>
          
          <div className="relative">
            <div className="absolute top-12 left-0 right-0 h-1 bg-blue-100 hidden lg:block"></div>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-lg">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
    <section 
  className="py-20 bg-cover bg-center relative overflow-hidden"
  style={{
    backgroundImage: "url('/images/our users.png')"
  }}
>
  {/* Blur Layer */}
  <div className="absolute inset-0 backdrop-blur-sm"></div>

  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-blue-900/60"></div>

  {/* Animated Glow */}
  <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>

  <div className="relative max-w-7xl mx-auto px-6">
    
    {/* Header */}
    <div className="text-center mb-16 animate-fade-in">
      <h2 className="text-4xl font-bold text-white mb-4">
        What Our Users Say
      </h2>
      <p className="text-xl text-gray-200">
        Join thousands of successful students
      </p>
    </div>
    
    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-8">
      {testimonials.map((testimonial, index) => (
        <div 
          key={index} 
          className="bg-white/90 backdrop-blur-md p-8 rounded-xl border border-white/20 shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div className="flex gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>

          <p className="text-gray-700 mb-6 italic">
            "{testimonial.text}"
          </p>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>

            <div>
              <p className="font-semibold text-gray-900">
                {testimonial.name}
              </p>
              <p className="text-sm text-gray-500">
                {testimonial.role}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join SkillMatch+ today and take the first step towards your dream career
          </p>
          <Link 
            to="/register" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">SkillMatch+</span>
              </div>
              <p className="text-gray-400">Empowering students to reach their career goals</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Companies</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 SkillMatch+. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

