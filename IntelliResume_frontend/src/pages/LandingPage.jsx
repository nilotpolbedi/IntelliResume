import React from 'react';
import { Link } from 'react-router-dom';
import { FaBrain, FaFileAlt, FaBriefcase, FaUserCheck, FaStar , FaRocket , FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { FaChevronRight, FaWandSparkles } from 'react-icons/fa6'
import { FiZap, FiCopy, FiUsers } from "react-icons/fi"; // Alternative, sleek icons
import { IoSparkles } from "react-icons/io5";


const LandingPage = () => {
  const features = [
    {
      icon: <FiZap className="w-12 h-12 text-primary" />,
      title: 'AI-Powered Precision',
      description: 'Leverage cutting-edge AI to analyze your input and generate a compelling, tailored resume that stands out.',
    },
    {
      icon: <FiCopy className="w-12 h-12 text-primary" />,
      title: 'Stunning Templates',
      description: 'Choose from a variety of professionally designed, modern resume templates that make an impact. (More coming soon!)',
    },
    {
      icon: <FiUsers className="w-12 h-12 text-primary" />,
      title: 'Job-Specific Optimization',
      description: 'Optimize your resume for specific job roles and industries, increasing your chances of landing interviews.',
    },
  ];

  const testimonials = [
    {
      quote: "This AI resume maker saved me so much time! My resume looks incredibly professional and got me multiple interviews within a week.",
      name: 'Neeraj Kumar',
      title: 'Software Engineer',
      image: 'https://randomuser.me/api/portraits/men/65.jpg',
    },
    {
      quote: "I struggled with writing my resume for ages. This tool made it so easy, and the AI suggestions were spot on. Highly recommend!",
      name: 'Sarah Chen',
      title: 'Marketing Manager',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      quote: "The variety of templates and the ease of use are fantastic. I finally have a resume I'm proud of. Thank you!",
      name: 'Rahul Sharma',
      title: 'UX Designer',
      image: 'https://randomuser.me/api/portraits/men/56.jpg',
    },
  ];

  return (
    <div className="bg-base-100 text-base-content antialiased">
      {/* Hero Section */}

       <section
        className="hero min-h-screen bg-cover bg-center relative isolate" // isolate for stacking context
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c7da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)', // Replace with YOUR image
        }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-base-200/80 via-base-100/70 to-base-200/80 backdrop-blur-sm" // Subtle gradient overlay with blur
          aria-hidden="true"
        ></div>

        {/* Content - dark text */}
        <div className="hero-content text-center py-20 px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
          <div className="max-w-3xl w-full"> {/* w-full to help with centering children */}

            {/* Optional: Small "AI Powered" badge above headline */}
            <div className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <IoSparkles className="mr-2 h-5 w-5" />
              AI-Powered Precision
            </div>

            <h1
              className="mb-6 text-4xl font-extrabold tracking-tight text-neutral sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ textShadow: '0 1px 3px rgba(0,0,0,0.1)' }} // Softer text shadow
            >
              Create Your <span className="text-primary">Winning Resume</span>, Effortlessly.
            </h1>

            <p className="mb-10 max-w-xl mx-auto text-lg leading-relaxed text-neutral-focus opacity-90 sm:text-xl">
              Stop struggling with formatting. Just share your story, and our intelligent AI crafts a professional, ATS-friendly resume in minutes.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
              <Link
                to="/generate-resume"
                className="btn btn-primary btn-lg w-full sm:w-auto shadow-lg hover:shadow-xl 
                           transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out
                           focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100" // Added offset for ring
              >
                Build Your Resume Free
                <FaArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Optional: Small trust/benefit points */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-content/80 sm:text-base">
              <div className="flex items-center">
                <FaCheckCircle className="mr-1.5 h-4 w-4 text-success" /> No Sign-Up Required
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="mr-1.5 h-4 w-4 text-success" /> Instant PDF Download
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="mr-1.5 h-4 w-4 text-success" /> ATS Friendly
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-base-200">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary">Why Choose IntelliResume ?</h2>
            <p className="mt-3 text-lg text-base-content opacity-75 max-w-2xl mx-auto">
              We provide the tools and intelligence you need to make your job application shine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card bg-base-100 shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out">
                <div className="card-body items-center text-center p-8">
                  <div className="p-4 bg-primary-focus rounded-full inline-block mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="card-title text-xl lg:text-2xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-base-content opacity-80 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (Optional but good) */}
      <section className="py-16 lg:py-24 bg-base-100">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">Simple Steps to Success</h2>
            <p className="mt-3 text-lg text-base-content opacity-75 max-w-2xl mx-auto">
              Creating your perfect resume is easier than you think.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="flex items-center justify-center mx-auto w-20 h-20 mb-6 rounded-full bg-secondary text-secondary-content text-3xl font-bold">1</div>
              <h3 className="text-xl font-semibold mb-2">Describe Yourself</h3>
              <p className="text-base-content opacity-80">Provide details about your skills, experience, and aspirations.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center mx-auto w-20 h-20 mb-6 rounded-full bg-secondary text-secondary-content text-3xl font-bold">2</div>
              <h3 className="text-xl font-semibold mb-2">AI Crafts Your Draft</h3>
              <p className="text-base-content opacity-80">Our AI analyzes your input and generates a professional first draft.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center mx-auto w-20 h-20 mb-6 rounded-full bg-secondary text-secondary-content text-3xl font-bold">3</div>
              <h3 className="text-xl font-semibold mb-2">Download & Apply</h3>
              <p className="text-base-content opacity-80">Review, edit if needed, and download your job-ready PDF resume.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-base-200">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary">Loved by Professionals</h2>
            <p className="mt-3 text-lg text-base-content opacity-75 max-w-2xl mx-auto">
              Don't just take our word for it. See what our users are saying.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card bg-base-100 shadow-lg">
                <div className="card-body p-8">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="w-5 h-5 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-base-content opacity-90 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                  <div className="flex items-center mt-auto">
                    <div className="avatar">
                      <div className="w-12 h-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                        <img src={testimonial.image} alt={testimonial.name} />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-base-content opacity-70">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-primary to-secondary text-primary-content">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <FaRocket className="w-20 h-20 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            Ready to Launch Your Career?
          </h2>
          <p className="mb-10 text-lg lg:text-xl opacity-90 max-w-2xl mx-auto">
            Join thousands of successful job seekers. Build your standout resume today and take the next step in your professional journey.
          </p>
          <Link to="/generate-resume" className="btn btn-accent btn-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-accent-content">
            Create My Resume Now <FaChevronRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer p-10 bg-neutral text-neutral-content">
        <div className="container mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <nav> {/* Changed from div to nav for semantics */}
            <h6 className="footer-title opacity-100 font-semibold">Intelli Resume</h6>
            <p className="text-sm opacity-80 max-w-xs">
              Your intelligent partner for creating professional, job-winning resumes with ease.
            </p>
          </nav>
          <nav>
            <h6 className="footer-title opacity-100 font-semibold">Product</h6>
            <Link to="/generate-resume" className="link link-hover">Create Resume </Link>
            <Link to="/services" className="link link-hover">Features</Link>
            <Link to="/about" className="link link-hover"> About Us</Link>
          </nav>
          <nav>
            <h6 className="footer-title opacity-100 font-semibold">Company</h6>
            <Link to="/contact" className="link link-hover">Contact</Link>
          </nav>
          <nav>
            <h6 className="footer-title opacity-100 font-semibold">Legal</h6>
            <Link to="/privacypolicy" className="link link-hover">Privacy Policy</Link>
            <Link to="/termsofservice" className="link link-hover"> Terms of Service</Link>
          </nav>
        </div>
        <div className="container mx-auto px-6 lg:px-8 mt-8 pt-8 border-t border-neutral-focus text-center text-sm opacity-70">
          <p>© {new Date().getFullYear()} IntelliResume. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;