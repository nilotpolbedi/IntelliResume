import React, { useRef } from "react"; 
import { FaGithub, FaLinkedin, FaPhone, FaEnvelope } from "react-icons/fa";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";
import toast from "react-hot-toast";


const Resume = ({ data }) => {
  const resumeRef = useRef(null);

  const handleDownloadPdf = () => {
    if (!resumeRef.current) {
      console.error("Resume element ref is not available.");
      toast.error("Error preparing PDF: Resume content not found.");
      return;
    }
      toPng(resumeRef.current, { 
        quality: 1.0,
      })
        .then((dataUrl) => {
          const pdf = new jsPDF("p", "mm", "a4");
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = pdf.internal.pageSize.getHeight();
          
          // Get image dimensions to scale it correctly
          const imgProps = pdf.getImageProperties(dataUrl);
          const imgWidth = imgProps.width;
          const imgHeight = imgProps.height;
          
          // Calculate aspect ratio
          const aspectRatio = imgWidth / imgHeight;
          
          let newImgWidth = pdfWidth - 20; // pdfWidth minus margins (10mm each side)
          let newImgHeight = newImgWidth / aspectRatio;

          // If scaled height is too big for the page, scale by height instead
          if (newImgHeight > pdfHeight - 20) {
            newImgHeight = pdfHeight - 20; // pdfHeight minus margins
            newImgWidth = newImgHeight * aspectRatio;
          }
          
          // Center the image if it's smaller than the page width after scaling
          const xOffset = (pdfWidth - newImgWidth) / 2;

          pdf.addImage(dataUrl, "PNG", xOffset, 10, newImgWidth, newImgHeight); // 10mm margin top or bottom
          pdf.save(`${data?.personalInformation?.fullName || "resume"}.pdf`);
        })
        .catch((err) => {
          console.error("Error generating image for PDF:", err);
          toast.error("Could not generate PDF image. Check console for details.");
        });
  };

  // Defensive check for data; though if it's null/undefined, parent should handle
  if (!data) {
    return <p>Loading resume data...</p>; // Or some other placeholder
  }

  return (
    <>
      <div
        ref={resumeRef}
        className="max-w-4xl mx-auto shadow-2xl rounded-lg p-8 space-y-6 bg-base-100 text-base-content border border-gray-200 dark:border-gray-700 transition-all duration-300"
      >
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-primary">
            {data.personalInformation?.fullName}
          </h1>
          <p className="text-lg text-gray-500">
            {data.personalInformation?.location}
          </p>

          <div className="flex flex-wrap justify-center space-x-4 mt-2"> {/* Added flex-wrap */}
            {data.personalInformation?.email && (
              <a
                href={`mailto:${data.personalInformation.email}`}
                className="flex items-center text-secondary hover:underline"
              >
                <FaEnvelope className="mr-2" /> {data.personalInformation.email}
              </a>
            )}
            {data.personalInformation?.phoneNumber && (
              <p className="flex items-center text-gray-500">
                <FaPhone className="mr-2" />{" "}
                {data.personalInformation.phoneNumber}
              </p>
            )}
          </div>

          <div className="flex flex-wrap justify-center space-x-4 mt-2"> {/* Added flex-wrap */}
            {data.personalInformation?.gitHub && (
              <a
                href={data.personalInformation.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-700 flex items-center"
              >
                <FaGithub className="mr-2" /> GitHub
              </a>
            )}
            {data.personalInformation?.linkedIn && (
              <a
                href={data.personalInformation.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-700 flex items-center"
              >
                <FaLinkedin className="mr-2" /> LinkedIn
              </a>
            )}
             {data.personalInformation?.portfolio && (
              <a
                href={data.personalInformation.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 hover:text-green-700 flex items-center" 
              >
                 🔗 Portfolio 
              </a>
            )}
          </div>
        </div>

        {data.summary && (
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">Summary</h2>
              <p className="text-gray-700 dark:text-gray-300">{data.summary}</p>
            </section>
          </>
        )}

        {(data.skills || []).length > 0 && (
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">Skills</h2>
              <div className="flex flex-wrap gap-2 mt-2"> {}
                {(data.skills || []).map((skill, index) => (
                  <div
                    key={index}
                    className="badge badge-outline badge-lg px-3 py-1"
                  >
                    {skill.title}
                    {skill.level && ` - ${skill.level}`}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {(data.experience || []).length > 0 && (
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">Experience</h2>
              {(data.experience || []).map((exp, index) => (
                <div
                  key={index}
                  className="mb-4 p-4 rounded-lg shadow-md bg-base-200 border border-gray-300 dark:border-gray-700"
                >
                  <h3 className="text-xl font-bold">{exp.jobTitle}</h3>
                  <p className="text-gray-500">
                    {exp.company} {exp.location && `| ${exp.location}`}
                  </p>
                  {exp.duration && <p className="text-gray-400">{exp.duration}</p>}
                  {exp.responsibility && <p className="mt-2 text-gray-600 dark:text-gray-300 whitespace-pre-line">
                    {exp.responsibility}
                  </p>}
                </div>
              ))}
            </section>
          </>
        )}
        
        {(data.education || []).length > 0 && (
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">Education</h2>
              {(data.education || []).map((edu, index) => (
                <div
                  key={index}
                  className="mb-4 p-4 rounded-lg shadow-md bg-base-200 border border-gray-300 dark:border-gray-700"
                >
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <p className="text-gray-500">
                    {edu.university}{edu.location && `, ${edu.location}`}
                  </p>
                  {edu.graduationYear && <p className="text-gray-400">
                    🎓 Graduation Year: {edu.graduationYear}
                  </p>}
                </div>
              ))}
            </section>
          </>
        )}

        {(data.certifications || []).length > 0 && (
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">
                Certifications
              </h2>
              {(data.certifications || []).map((cert, index) => (
                <div
                  key={index}
                  className="mb-4 p-4 rounded-lg shadow-md bg-base-200 border border-gray-300 dark:border-gray-700"
                >
                  <h3 className="text-xl font-bold">{cert.title}</h3>
                  <p className="text-gray-500">
                    {cert.issuingOrganization}
                    {cert.year && ` - ${cert.year}`}
                  </p>
                </div>
              ))}
            </section>
          </>
        )}
        
        {(data.projects || []).length > 0 && (
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">Projects</h2>
              {(data.projects || []).map((proj, index) => (
                <div
                  key={index}
                  className="mb-4 p-4 rounded-lg shadow-md bg-base-200 border border-gray-300 dark:border-gray-700"
                >
                  <h3 className="text-xl font-bold">{proj.title}</h3>
                  {proj.description && <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line">
                    {proj.description}
                  </p>}
                  {proj.technologiesUsed && <p className="text-gray-500">
                    🛠 Technologies: {proj.technologiesUsed}
                  </p>}
                  {proj.githubLink && (
                    <a
                      href={proj.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      🔗 GitHub Link
                    </a>
                  )}
                </div>
              ))}
            </section>
          </>
        )}

        {(data.achievements || []).length > 0 && ( 
          <>
            <div className="divider"></div>
            <section>
              <h2 className="text-2xl font-semibold text-secondary">
                Achievements
              </h2>
              {(data.achievements || []).map((ach, index) => ( 
                <div
                  key={index}
                  className="mb-4 p-4 rounded-lg shadow-md bg-base-200 border border-gray-300 dark:border-gray-700"
                >
                  <h3 className="text-xl font-bold">{ach.title}</h3>
                  {ach.year && <p className="text-gray-500">{ach.year}</p>}
                  {ach.extraInformation && <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line">
                    {ach.extraInformation}
                  </p>}
                </div>
              ))}
            </section>
          </>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> {/* Layout for languages/interests */}
          {(data.languages || []).length > 0 && (
            <section>
              <div className="divider md:hidden"></div> {/* Divider for mobile */}
              <h2 className="text-2xl font-semibold text-secondary">Languages</h2>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300">
                {(data.languages || []).map((lang, index) => (
                  <li key={index}>{lang.name}</li>
                ))}
              </ul>
            </section>
          )}

          {(data.interests || []).length > 0 && (
            <section>
              <div className="divider md:hidden"></div> {/* Divider for mobile */}
              <h2 className="text-2xl font-semibold text-secondary">Interests</h2>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300">
                {(data.interests || []).map((interest, index) => (
                  <li key={index}>{interest.name}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

      </div>

      <section className="flex justify-center mt-8 mb-8"> 
        <button onClick={handleDownloadPdf} className="btn btn-primary"> 
          Download PDF
        </button>
      </section>
    </>
  );
};

export default Resume;