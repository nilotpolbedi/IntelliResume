import React from 'react';
import { Link } from 'react-router-dom'; 

const TermsOfService = () => {
  const appName = "IntelliResume";
  const effectiveDate = "May 20 , 2025";
  const contactEmail = "npb.tech2help@gmail.com";

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-base-100 p-8 sm:p-10 rounded-xl shadow-lg">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-primary mb-2">Terms of Service</h1>
          <p className="text-sm text-base-content/70">Last Updated: {effectiveDate}</p>
        </header>

        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-base-content/90">
          <p>
            Welcome to {appName}! These Terms of Service ("Terms") govern your use of the {appName} application and any related services provided by us (collectively, the "Service").
            Please read these Terms carefully before using the Service.
          </p>

          <p>
            By accessing or using the Service, you agree to be bound by these Terms. If you
            disagree with any part of the terms, then you may not access the Service.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">1. Acceptance of Terms</h2>
          <p>
            By creating an account or using our Service, you confirm that you are at least 18 years
            old and capable of entering into a binding agreement. If you are using the Service on
            behalf of an organization, you represent that you have the authority to bind that
            organization to these Terms.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">2. Description of Service</h2>
          <p>
            {appName} provides users with tools to generate, edit, and manage resumes using
            artificial intelligence and user-provided information. The Service may include various
            templates, AI-powered content suggestions, and PDF download capabilities. Features and
            functionalities of the Service may change over time.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">3. User Accounts</h2>
          <p>
            To access certain features of the Service, you may be required to create an account.
            You are responsible for maintaining the confidentiality of your account password and
            for all activities that occur under your account. You agree to notify us immediately
            of any unauthorized use of your account. We reserve the right to suspend or terminate
            your account if any information provided during the registration process or thereafter
            proves to be inaccurate, false, or misleading.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">4. User Responsibilities and Conduct</h2>
          <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You are solely responsible for the accuracy, quality, integrity, legality, reliability, and appropriateness of all data and information you input into the Service.</p>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Service in any way that violates any applicable federal, state, local, or international law or regulation.</li>
            <li>Impersonate or attempt to impersonate {appName}, an {appName} employee, another user, or any other person or entity.</li>
            <li>Engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Service, or which, as determined by us, may harm {appName} or users of the Service or expose them to liability.</li>
            <li>Use any robot, spider, or other automatic device, process, or means to access the Service for any purpose, including monitoring or copying any of the material on the Service.</li>
            <li>Introduce any viruses, trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">5. Intellectual Property Rights</h2>
          <p>
            The Service and its original content (excluding User Content), features, and
            functionality are and will remain the exclusive property of {appName} and its
            licensors. The Service is protected by copyright, trademark, and other laws of both
            the [Your Country] and foreign countries. Our trademarks and trade dress may not be
            used in connection with any product or service without the prior written consent of {appName}.
          </p>
          <p>
            You retain all rights to the content you create or upload to the Service ("User Content").
            By submitting User Content, you grant us a worldwide, non-exclusive, royalty-free license
            to use, reproduce, modify (for formatting purposes), and display such User Content solely
            for the purpose of providing the Service to you.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">6. AI-Generated Content</h2>
          <p>
            The Service utilizes artificial intelligence to assist in generating resume content.
            While we strive to provide accurate and helpful suggestions, AI-generated content may
            sometimes be inaccurate, incomplete, or reflect biases present in the data it was
            trained on. You are solely responsible for reviewing, editing, and verifying the
            accuracy and appropriateness of all content, including AI-generated content, before
            using it in your resume or for any other purpose. {appName} disclaims any liability
            for inaccuracies or issues arising from AI-generated content.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">7. Fees and Payment </h2>
          <p>
            Currently, {appName} is offered free of charge. We reserve the right to introduce fees
            for certain features or for the Service as a whole in the future. We will provide you
            with advance notice of any such changes.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">8. Termination</h2>
          <p>
            We may terminate or suspend your account and bar access to the Service immediately,
            without prior notice or liability, under our sole discretion, for any reason whatsoever,
            including without limitation if you breach the Terms.
          </p>
          <p>
            If you wish to terminate your account, you may do so by following the instructions on
            the Service or by contacting us. All provisions of the Terms which by their nature
            should survive termination shall survive termination, including, without limitation,
            ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">9. Disclaimer of Warranties</h2>
          <p>
            The Service is provided on an "AS IS" and "AS AVAILABLE" basis. {appName} makes no
            warranties, expressed or implied, and hereby disclaims and negates all other
            warranties including, without limitation, implied warranties or conditions of
            merchantability, fitness for a particular purpose, or non-infringement of
            intellectual property or other violation of rights.
          </p>
          <p>
            Further, {appName} does not warrant or make any representations concerning the
            accuracy, likely results, or reliability of the use of the materials on its Service
            or otherwise relating to such materials or on any sites linked to this Service.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">10. Limitation of Liability</h2>
          <p>
            In no event shall {appName}, nor its directors, employees, partners, agents,
            suppliers, or affiliates, be liable for any indirect, incidental, special,
            consequential or punitive damages, including without limitation, loss of profits, data,
            use, goodwill, or other intangible losses, resulting from (i) your access to or use
            of or inability to access or use the Service; (ii) any conduct or content of any
            third party on the Service; (iii) any content obtained from the Service; and (iv)
            unauthorized access, use or alteration of your transmissions or content, whether based
            on warranty, contract, tort (including negligence) or any other legal theory, whether
            or not we have been informed of the possibility of such damage, and even if a remedy
            set forth herein is found to have failed of its essential purpose.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">11. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of India and US "],
            without regard to its conflict of law provisions.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">12. Changes to Terms</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any
            time. If a revision is material, we will provide at least 21 days' notice
            prior to any new terms taking effect. What constitutes a material change will be
            determined at our sole discretion. By continuing to access or use our Service after
            any revisions become effective, you agree to be bound by the revised terms.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">13. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at{' '}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>

          <p className="mt-10 text-center">
            <Link to="/" className="btn btn-ghost">Back to Home</Link>
          </p>
        </article>
      </div>
    </div>
  );
};

export default TermsOfService;