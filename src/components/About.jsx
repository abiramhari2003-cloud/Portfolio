import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProfileCard from "./ui/ProfileCard";
import profileImg from "../assets/profile_new.jpg";
import profile from "../assets/passport_size.jpg";
import { X, Download, ExternalLink, Briefcase, GraduationCap, Mail, Phone, MapPin, Globe, Award } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const About = () => {
  const [showResume, setShowResume] = useState(false);
  const [activeTab, setActiveTab] = useState("experience");

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Resume.pdf";
    link.download = "Hari_Abiram_G_Resume.pdf";
    link.click();
  };

  return (
    <>
      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col lg:flex-row justify-between items-center lg:items-start px-4 sm:px-6 md:px-8 lg:ml-65 lg:p-5 space-y-8 lg:space-y-0 lg:space-x-8"
      >
        <motion.div
          variants={fadeUp}
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="w-full max-w-md lg:max-w-none"
        >
          <ProfileCard
            name="Hari Abiram G"
            title="Junior MERN Stack Developer"
            handle="abiramhari2003-cloud"
            status="Junior MERN Stack Developer"
            contactText="Let's Connect"
            miniAvatarUrl={profile}
            avatarUrl={profileImg}
            showUserInfo
            enableTilt
            enableMobileTilt={false}
            location="Pollachi, TN, India"
            linkedinUrl="https://www.linkedin.com/in/hari-abiram-g-611923228/"
          />
        </motion.div>
        <motion.div
          variants={container}
          className="flex flex-col justify-center space-y-6 md:space-y-8 w-full lg:max-w-xl lg:mr-40"
        >
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="text-3xl sm:text-4xl font-semibold leading-tight text-center lg:text-left"
          >
            A developer who{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#27CBCB] to-[#26D868]">
              cares about the details
            </span>
          </motion.h2>
          <motion.div variants={fadeUp} className="relative pl-6">
            <div className="absolute left-0 top-2 w-1 h-20 bg-linear-to-b from-[#27CBCB] to-[#26D868] rounded-full" />
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Junior MERN Stack Developer at Yale IT Skill Hub with hands-on experience building dynamic React interfaces, secure Node.js/Express APIs, and production-ready authentication flows using JWT.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="bg-linear-to-br from-gray-900/50 to-transparent p-4 sm:p-5 rounded-xl border border-gray-800/50"
          >
            <p className="text-[#80978F] text-sm sm:text-base leading-relaxed italic">
              &quot;I translate design mock-ups into accessible web components and engineer secure backend systems, while collaborating in agile teams to optimize performance and ship reliable applications.&quot;
            </p>
          </motion.div>
          {/* Animated Tab Switcher */}
          <div className="space-y-4 w-full">
            <div className="flex border-b border-gray-800 gap-4 sm:gap-6 justify-center lg:justify-start overflow-x-auto scrollbar-none pb-px">
              {[
                { id: "experience", label: "Experience", icon: <Briefcase size={16} /> },
                { id: "education", label: "Education", icon: <GraduationCap size={16} /> },
                { id: "info", label: "Overview & Bio", icon: <Award size={16} /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-sm sm:text-base font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id ? "text-[#27CBCB]" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeAboutTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#27CBCB]"
                    />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="min-h-[240px] pt-2"
              >
                {activeTab === "experience" && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-800/40 pb-3 gap-2">
                      <div>
                        <h4 className="text-lg font-bold text-white">Junior MERN Stack Developer</h4>
                        <p className="text-sm text-[#27CBCB]">Yale IT Skill Hub | Coimbatore, TN</p>
                      </div>
                      <span className="text-xs font-mono text-gray-400 bg-gray-900 px-3 py-1 rounded-full border border-gray-800">
                        2026 - PRESENT
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Built dynamic and interactive user interfaces using React.js, HTML5, and CSS3, translating design mock-ups into functional, accessible web components that improved user engagement.",
                        "Engineered robust server-side logic with Node.js and Express.js, including the implementation of secure user authentication (JWT) and authorization protocols.",
                        "Collaborated in an agile environment to troubleshoot, debug, and optimize application code, reducing page load times and resolving critical software defects prior to deployment.",
                      ].map((bullet, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="flex items-start gap-3"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#26D868] mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-300 leading-relaxed">{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "education" && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-800/40 pb-3 gap-2">
                      <div>
                        <h4 className="text-lg font-bold text-white">Master of Computer Application (MCA)</h4>
                        <p className="text-sm text-[#27CBCB]">Sree Saraswathi Thyagaraja College | Pollachi, TN</p>
                      </div>
                      <span className="text-xs font-mono text-gray-400 bg-gray-900 px-3 py-1 rounded-full border border-gray-800">
                        Graduated JUNE 2024
                      </span>
                    </div>
                    <div className="bg-linear-to-br from-gray-900/60 to-transparent p-5 rounded-xl border border-gray-800/60 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">Academic Score:</span>
                        <span className="text-base font-bold text-[#26D868] bg-[#26D868]/10 px-3 py-1 rounded-lg border border-[#26D868]/20">
                          CGPA 7.2
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        Curriculum concentrated on MERN stack architectures, advanced database management (MongoDB, MySQL), secure API design, client-side scripting, and modern development standards.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "info" && (
                  <div className="space-y-4">
                    <div className="bg-linear-to-br from-gray-900/50 to-transparent p-4 rounded-xl border border-gray-800/50">
                      <p className="text-[#80978F] text-sm sm:text-base leading-relaxed italic">
                        &quot;I translate design mock-ups into accessible web components and engineer secure backend systems, while collaborating in agile teams to optimize performance and ship reliable applications.&quot;
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 bg-gray-900/30">
                        <MapPin size={18} className="text-[#27CBCB]" />
                        <div>
                          <p className="text-xs text-gray-500">Location</p>
                          <p className="text-sm text-gray-300 font-medium">Pollachi, TN, INDIA</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 bg-gray-900/30">
                        <Phone size={18} className="text-[#26D868]" />
                        <div>
                          <p className="text-xs text-gray-500">Phone</p>
                          <p className="text-sm text-gray-300 font-medium">9345623687</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 bg-gray-900/30">
                        <Mail size={18} className="text-[#27CBCB]" />
                        <div>
                          <p className="text-xs text-gray-500">Email</p>
                          <a href="mailto:abiramhari2003@gmail.com" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
                            abiramhari2003@gmail.com
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 bg-gray-900/30">
                        <Globe size={18} className="text-[#26D868]" />
                        <div>
                          <p className="text-xs text-gray-500">Website</p>
                          <a href="http://www.greatsiteaddress.com" target="_blank" rel="noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
                            greatsiteaddress.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.button
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowResume(true)}
            className="cursor-pointer group w-full border border-gray-700 px-6 py-3 rounded-lg hover:border-[#27CBCB] hover:text-[#27CBCB] transition-all"
          >
            <span className="flex justify-center items-center gap-2">
              View Full Resume
              <ExternalLink
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </span>
          </motion.button>
        </motion.div>
      </motion.section>
      <AnimatePresence>
        {showResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="bg-[#101318] rounded-2xl w-full max-w-6xl h-[90vh] border border-gray-800 overflow-hidden"
            >
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-800">
                <h3 className="text-xl sm:text-2xl font-bold text-[#27CBCB]">Resume</h3>
                <div className="flex gap-2 sm:gap-3">
                  <a
                    href="/Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 sm:px-4 sm:py-2 bg-gray-800 rounded-lg hover:bg-gray-700"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <button
                    onClick={handleDownload}
                    className="p-2 sm:px-4 sm:py-2 bg-linear-to-r from-[#27CBCB] to-[#26D868] rounded-lg cursor-pointer"
                  >
                    <Download size={18} />
                  </button>
                  <button
                    onClick={() => setShowResume(false)}
                    className="p-2 hover:bg-gray-800 rounded-lg"
                  >
                    <X size={22} />
                  </button>
                </div>
              </div>
              <iframe
                src="/Resume.pdf"
                className="w-full h-[calc(90vh-80px)] sm:h-[calc(90vh-88px)] bg-white"
                title="Resume"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default About;