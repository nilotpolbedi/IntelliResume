import React from 'react';
import { FaBrain, FaFilePdf, FaEdit, FaShieldAlt, FaSyncAlt, FaPalette } from 'react-icons/fa';
import { Link } from 'react-router-dom'; 

const services = [
  {
    icon: FaBrain,
    title: 'AI-Powered Content Generation',
    description: 'Our intelligent system helps you craft compelling summary statements, experience bullet points, and skill descriptions optimized for ATS and human readers.',
  },
  {
    icon: FaFilePdf,
    title: 'Professional PDF Downloads',
    description: 'Generate and download industry-standard PDF resumes that are clean, professional, and ready to impress employers.',
  },
  {
    icon: FaEdit,
    title: 'Easy Editing & Customization',
    description: 'Our intuitive form allows you to easily input and modify all sections of your resume, giving you full control over the final output.',
  },
  {
    icon: FaPalette, // Placeholder for template selection
    title: 'Multiple Template Options (Coming Soon)',
    description: 'Choose from a variety of professionally designed templates to match your style and industry. Easily switch between looks.',
  },
  {
    icon: FaSyncAlt,
    title: 'Real-time Preview',
    description: 'See how your resume looks as you build it, allowing for quick adjustments and ensuring a perfect final product.',
  },
  {
    icon: FaShieldAlt,
    title: 'Secure & Private',
    description: 'Your data is important. We prioritize your privacy and ensure your information is handled securely. (Define your privacy policy).',
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-primary mb-4">
            Our Services
          </h1>
          <p className="text-xl text-base-content opacity-80 max-w-2xl mx-auto">
            Everything you need to create a job-winning resume, powered by smart technology and user-friendly design.
          </p>
        </section>

        {/* Services Grid */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="card-body items-center text-center">
                <service.icon className="text-5xl text-accent mb-4" />
                <h2 className="card-title text-2xl text-secondary">{service.title}</h2>
                <p className="text-base-content opacity-90">{service.description}</p>
              </div>
            </div>
          ))}
        </section>

        {/* How It Works Section (Optional) */}
        <section className="mb-16 p-8 bg-base-100 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-secondary mb-6 text-center">How It Works</h2>
          <ol className="list-decimal list-inside space-y-4 text-base-content opacity-90 text-lg">
            <li>
              <strong>Describe Yourself:</strong> Provide a detailed description for our AI to understand your profile, or fill out our comprehensive form.
            </li>
            <li>
              <strong>AI Generates/You Edit:</strong> Let our AI draft your resume sections, or manually input your details. Fine-tune every aspect to perfection.
            </li>
            <li>
              <strong>Preview & Refine:</strong> Instantly see your resume. Make edits until it's just right.
            </li>
            <li>
              <strong>Download PDF:</strong> Get your professional resume as a high-quality PDF, ready for your job search.
            </li>
          </ol>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-16">
          <h2 className="text-3xl font-bold text-secondary mb-6">Ready to Elevate Your Career?</h2>
          <p className="text-lg text-base-content opacity-80 mb-8 max-w-xl mx-auto">
            Experience the easiest and most effective way to build a resume that gets noticed.
          </p>
          <Link to="/generate-resume" className="btn btn-primary btn-lg">
            Start Building Your Resume
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Services;