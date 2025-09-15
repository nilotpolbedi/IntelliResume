import React from 'react';
import { Link } from 'react-router-dom'; 

const PrivacyPolicy = () => {
  const appName = "IntelliResume"; 
  const effectiveDate = "May 20, 2025"; 
  const contactEmail = "npb.tech2help@gmail.com";
  const companyAddress = "Kolkata - 02 , West Bengal, India";

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-base-100 p-8 sm:p-10 rounded-xl shadow-lg">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-primary mb-2">Privacy Policy</h1>
          <p className="text-sm text-base-content/70">Last Updated: {effectiveDate}</p>
        </header>

        <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-base-content/90">
          <p>
            Welcome to {appName} . We are committed to protecting your
            personal information and your right to privacy. If you have any questions or concerns
            about this privacy notice, or our practices with regards to your personal information,
            please contact us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>

          <p>
            This Privacy Policy applies to all information collected through our application
            ({appName}), and/or any related services, sales, marketing or events (we refer to them
            collectively in this privacy notice as the "Services").
          </p>

          <p>
            <strong>Please read this privacy notice carefully as it will help you understand what
            we do with the information that we collect.</strong>
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">1. WHAT INFORMATION DO WE COLLECT?</h2>
          <h3 className="text-xl font-medium text-secondary/80 mt-4 mb-2">Personal information you disclose to us</h3>
          <p>
            We collect personal information that you voluntarily provide to us when you register on
            the Services, express an interest in obtaining information about us or our products and
            Services, when you participate in activities on the Services or otherwise when you
            contact us.
          </p>
          <p>
            The personal information that we collect depends on the context of your interactions
            with us and the Services, the choices you make and the products and features you use.
            The personal information we collect may include the following:
          </p>
          <ul>
            <li><strong>Account Information:</strong> Name, email address, password (hashed).</li>
            <li><strong>Resume Data:</strong> Information you provide to build your resume, such as work experience, education, skills, contact details, and any other information you choose to include in your resume documents.</li>
            <li><strong>Usage Data:</strong> Information about how you use our Services, such as features accessed, time spent on pages. </li>
          </ul>
          <h3 className="text-xl font-medium text-secondary/80 mt-4 mb-2">Information automatically collected</h3>
          <p>
            We automatically collect certain information when you visit, use or navigate the
            Services. This information does not reveal your specific identity (like your name or
            contact information) but may include device and usage information, such as your IP
            address, browser and device characteristics, operating system, language preferences,
            referring URLs, device name, country, location, information about how and when you use
            our Services and other technical information. This information is primarily needed to
            maintain the security and operation of our Services, and for our internal analytics
            and reporting purposes.
          </p>
          <p>
            Like many businesses, we also collect information through cookies and similar technologies.
            (Add details about your cookie usage or link to a separate Cookie Policy).
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">2. HOW DO WE USE YOUR INFORMATION?</h2>
          <p>
            We use personal information collected via our Services for a variety of business
            purposes described below. We process your personal information for these purposes in
            reliance on our legitimate business interests, in order to enter into or perform a
            contract with you, with your consent, and/or for compliance with our legal obligations.
          </p>
          <ul>
            <li>To facilitate account creation and logon process.</li>
            <li>To provide and manage our Services (e.g., generate resumes).</li>
            <li>To send administrative information to you.</li>
            <li>To respond to user inquiries/offer support to users.</li>
            <li>To improve our Services and user experience.</li>
            <li>For security and fraud prevention.</li>
            <li>To enforce our terms, conditions, and policies.</li>
            {/* Add other uses specific to your app */}
          </ul>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">3. WILL YOUR INFORMATION BE SHARED WITH ANYONE?</h2>
          <p>
            We only share information with your consent, to comply with laws, to provide you with
            services, to protect your rights, or to fulfill business obligations. We may process or
            share your data that we hold based on the following legal basis:
          </p>
          <ul>
            <li><strong>Consent:</strong> We may process your data if you have given us specific consent to use your personal information for a specific purpose.</li>
            <li><strong>Legitimate Interests:</strong> We may process your data when it is reasonably necessary to achieve our legitimate business interests.</li>
            <li><strong>Performance of a Contract:</strong> Where we have entered into a contract with you, we may process your personal information to fulfill the terms of our contract.</li>
            <li><strong>Legal Obligations:</strong> We may disclose your information where we are legally required to do so in order to comply with applicable law, governmental requests, a judicial proceeding, court order, or legal process.</li>
            <li><strong>Vital Interests:</strong> We may disclose your information where we believe it is necessary to investigate, prevent, or take action regarding potential violations of our policies, suspected fraud, situations involving potential threats to the safety of any person and illegal activities, or as evidence in litigation in which we are involved.</li>
          </ul>
          <p>
            More specifically, we may need to process your data or share your personal information in the following situations: Service Providers, Business Transfers, Affiliates, etc. (Be specific about who you share data with, e.g., payment processors, cloud hosting, analytics providers).
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">4. HOW LONG DO WE KEEP YOUR INFORMATION?</h2>
          <p>
            We will only keep your personal information for as long as it is necessary for the
            purposes set out in this privacy notice, unless a longer retention period is required
            or permitted by law (such as tax, accounting or other legal requirements). When we have
            no ongoing legitimate business need to process your personal information, we will
            either delete or anonymize such information, or, if this is not possible (for example,
            because your personal information has been stored in backup archives), then we will
            securely store your personal information and isolate it from any further processing
            until deletion is possible.
          </p>
          <p>
            Specifically for resume data, you can delete your resumes and account information through your account settings.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">5. HOW DO WE KEEP YOUR INFORMATION SAFE?</h2>
          <p>
            We have implemented appropriate technical and organizational security measures designed
            to protect the security of any personal information we process. However, despite our
            safeguards and efforts to secure your information, no electronic transmission over the
            Internet or information storage technology can be guaranteed to be 100% secure, so we
            cannot promise or guarantee that hackers, cybercriminals, or other unauthorized
            third parties will not be able to defeat our security and improperly collect, access,
            steal, or modify your information. Although we will do our best to protect your
            personal information, transmission of personal information to and from our Services is
            at your own risk. You should only access the Services within a secure environment.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">6. DO WE COLLECT INFORMATION FROM MINORS?</h2>
          <p>
            We do not knowingly solicit data from or market to children under 18 years of age. By
            using the Services, you represent that you are at least 18 or that you are the parent
            or guardian of such a minor and consent to such minor dependent’s use of the Services.
            If we learn that personal information from users less than 18 years of age has been
            collected, we will deactivate the account and take reasonable measures to promptly
            delete such data from our records.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">7. WHAT ARE YOUR PRIVACY RIGHTS?</h2>
          <p>
            In some regions (like the EEA, UK, and Canada), you have certain rights under
            applicable data protection laws. These may include the right (i) to request access and
            obtain a copy of your personal information, (ii) to request rectification or erasure;
            (iii) to restrict the processing of your personal information; and (iv) if applicable,
            to data portability. In certain circumstances, you may also have the right to object
            to the processing of your personal information.
          </p>
          <p>
            If you are resident in the European Economic Area and you believe we are unlawfully
            processing your personal information, you also have the right to complain to your local
            data protection supervisory authority.
          </p>
          <p>
            You can review, change, or terminate your account at any time.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">8. CONTROLS FOR DO-NOT-TRACK FEATURES</h2>
          <p>
            Most web browsers and some mobile operating systems and mobile applications include a
            Do-Not-Track ("DNT") feature or setting you can activate to signal your privacy
            preference not to have data about your online browsing activities monitored and
            collected. At this stage no uniform technology standard for recognizing and
            implementing DNT signals has been finalized. As such, we do not currently respond to
            DNT browser signals or any other mechanism that automatically communicates your choice
            not to be tracked online.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">9. UPDATES TO THIS NOTICE</h2>
          <p>
            We may update this privacy notice from time to time. The updated version will be
            indicated by an updated "Last Updated" date and the updated version will be effective
            as soon as it is accessible. We encourage you to review this privacy notice frequently
            to be informed of how we are protecting your information.
          </p>

          <h2 className="text-2xl font-semibold text-secondary mt-6 mb-3">10. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</h2>
          <p>
            If you have questions or comments about this notice, you may email us at{' '}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a> or by post to:
          </p>
          <address className="not-italic">
            {appName} <br />
            {companyAddress}
          </address>

          <p className="mt-10 text-center">
            <Link to="/" className="btn btn-ghost">Back to Home</Link>
          </p>
        </article>
      </div>
    </div>
  );
};

export default PrivacyPolicy;