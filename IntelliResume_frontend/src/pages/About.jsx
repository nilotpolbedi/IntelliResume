import React from 'react';
import { FaLightbulb, FaUsers, FaRocket, FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-primary mb-4">
            About IntelliResume
          </h1>
          <p className="text-xl text-base-content opacity-80 max-w-2xl mx-auto">
            Crafting professional resumes, simplified. We empower you to create standout career documents with ease and intelligence.
          </p>
        </section>

        {/* Our Mission Section */}
        <section className="mb-16 p-8 bg-base-100 rounded-xl shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <FaLightbulb className="text-6xl text-accent mb-4 md:mb-0" />
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-3">Our Mission</h2>
              <p className="text-base-content opacity-90 leading-relaxed">
                Our mission is to democratize professional resume building. We believe everyone deserves a chance to present their best self to potential employers, regardless of their design skills or writing expertise. We aim to provide an intuitive, AI-powered platform that makes resume creation efficient, effective, and even enjoyable.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-secondary mb-10">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-base-100 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <FaRocket className="text-4xl text-primary mb-3" />
              <h3 className="text-xl font-semibold mb-2">AI-Powered Assistance</h3>
              <p className="text-base-content opacity-80">
                Leverage the power of artificial intelligence to generate compelling resume content, tailored to your experience and job descriptions.
              </p>
            </div>
            <div className="p-6 bg-base-100 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <FaUsers className="text-4xl text-primary mb-3" />
              <h3 className="text-xl font-semibold mb-2">User-Friendly Interface</h3>
              <p className="text-base-content opacity-80">
                Our intuitive design ensures a smooth and straightforward resume building experience, from start to finish.
              </p>
            </div>
            <div className="p-6 bg-base-100 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <FaHeart className="text-4xl text-primary mb-3" />
              <h3 className="text-xl font-semibold mb-2">Customizable Templates</h3>
              <p className="text-base-content opacity-80">
                Choose from a variety of professional templates and customize them to reflect your personal brand. (Feature coming soon!)
              </p>
            </div>
            <div className="p-6 bg-base-100 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <FaLightbulb className="text-4xl text-primary mb-3" />
              <h3 className="text-xl font-semibold mb-2">Instant PDF Downloads</h3>
              <p className="text-base-content opacity-80">
                Generate and download your resume as a polished PDF, ready for job applications, in just a few clicks.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-16">
          <h2 className="text-3xl font-bold text-secondary mb-6">Ready to Build Your Future?</h2>
          <p className="text-lg text-base-content opacity-80 mb-8 max-w-xl mx-auto">
            Start creating a resume that opens doors. Our tool is designed to help you succeed.
          </p>
          <Link to="/generate-resume" className="btn btn-primary btn-lg">
            Create Your Resume Now
          </Link>
        </section>
      </div>
    </div>
  );
};

export default About;