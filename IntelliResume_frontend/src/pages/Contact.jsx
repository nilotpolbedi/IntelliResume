import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import toast from 'react-hot-toast'; // For form submission feedback

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log('Form data submitted:', formData);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-primary mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-base-content opacity-80 max-w-2xl mx-auto">
            Have questions, feedback, or need support? We're here to help.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-10 bg-base-100 p-8 rounded-xl shadow-lg">
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-secondary mb-6">Contact Information</h2>
            <p className="text-base-content opacity-90 leading-relaxed mb-6"> {/* Added mb-6 for spacing */}
              Feel free to reach out to us through any of the methods below, or use the contact form. We aim to respond to all inquiries within 24-48 hours.
            </p>
            <div className="flex items-center space-x-3 text-lg">
              <FaEnvelope className="text-accent text-2xl" />
              <a href="mailto:npb.tech2help@gmail.com" className="text-base-content hover:text-primary">
                npb.tech2help@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-3 text-lg">
              <FaPhone className="text-accent text-2xl" />
              <span className="text-base-content">(+91-33) 456-7890 (Mon-Fri, 9am-5pm IST)</span>
            </div>
            <div className="flex items-start space-x-3 text-lg">
              <FaMapMarkerAlt className="text-accent text-2xl mt-1" />
              <span className="text-base-content">
                Kolkata - 02 , West Bengal, India
              </span>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-bold text-secondary mb-6">Send Us a Message</h2>
            <div>
              <label htmlFor="name" className="label">
                <span className="label-text text-base font-medium">Full Name</span>
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered w-full bg-base-100"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="label">
                <span className="label-text text-base font-medium">Email Address</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="input input-bordered w-full bg-base-100"
                required
              />
            </div>
            <div>
              <label htmlFor="subject" className="label">
                <span className="label-text text-base font-medium">Subject</span>
              </label>
              <input
                type="text"
                name="subject"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                className="input input-bordered w-full bg-base-100"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="label">
                <span className="label-text text-base font-medium">Your Message</span>
              </label>
              <textarea
                name="message"
                id="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="textarea textarea-bordered w-full bg-base-100"
                required
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <FaPaperPlane className="mr-2" />
                )}
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;