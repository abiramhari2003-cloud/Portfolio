/* eslint-disable react/prop-types */
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3,
  FaGithub,
  FaDatabase,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiSupabase,
  SiPostman,
  SiJquery,
  SiFramer,
} from "react-icons/si";
import { TbApi, TbBrandVscode } from "react-icons/tb";
import { RiJavascriptFill, RiAiGenerate, RiRobotLine } from "react-icons/ri";

const categories = {
  languages: [
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3 /> },
    { name: "JavaScript", icon: <RiJavascriptFill /> },
  ],
  frameworks: [
    { name: "ReactJS", icon: <FaReact /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "NodeJS", icon: <FaNodeJs /> },
    { name: "jQuery", icon: <SiJquery /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Bootstrap", icon: <FaBootstrap /> },
    { name: "Motion.dev", icon: <SiFramer /> },
  ],
  database: [
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "SQL", icon: <FaDatabase /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "Supabase", icon: <SiSupabase /> },
  ],
  api: [
    { name: "REST APIs", icon: <TbApi /> },
    { name: "Postman", icon: <SiPostman /> },
    { name: "Gemini API Integration", icon: <RiAiGenerate /> },
  ],
  tools: [
    { name: "Git", icon: <FaGitAlt /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "VS Code", icon: <TbBrandVscode /> },
    { name: "Antigravity (AI)", icon: <RiRobotLine /> },
  ],
};

const others = [
  { name: "Agile Environments", icon: <RiRobotLine /> },
  { name: "Secure Auth (JWT)", icon: <RiAiGenerate /> },
  { name: "Troubleshooting & Debugging", icon: <TbBrandVscode /> },
];

const tabs = ["all", ...Object.keys(categories)];

const Stack = () => {
  const [active, setActive] = useState("all");

  const Capsule = ({ tech }) => (
    <motion.div
      whileHover={{ y: -6 }}
      className="group flex items-center gap-3 px-4 sm:px-5 py-3
        rounded-full border border-gray-700/40
        bg-gray-900/40 backdrop-blur transition-all"
    >
      <span className="text-xl text-gray-400 group-hover:text-[#27CBCB] transition-colors">
        {tech.icon}
      </span>
      <span className="text-sm sm:text-md font-medium text-gray-200">{tech.name}</span>
    </motion.div>
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="px-4 sm:px-6 md:px-8 lg:ml-65 lg:p-5 space-y-8 md:space-y-12"
    >
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-0">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27CBCB] text-center lg:text-left">My Tech Stack</h2>
          <p className="text-[#80978F] text-base sm:text-lg mt-2 text-center lg:text-left">
            The technologies I reach for most often - each chosen with purpose
          </p>
        </div>
        <div className="w-full lg:w-60 bg-gray-900/40 backdrop-blur-sm py-4 px-5 mr-35 rounded-xl border border-gray-700/40">
          <p className="text-gray-200 text-sm italic leading-relaxed mb-3">
            &quot;Use boring tech. Build something that lasts.&quot;
          </p>
          <div className="flex items-center">
            <div className="flex-1">
              <span className="text-gray-400 text-xs font-medium">
                ~ Dan McKinley
              </span>
            </div>
            <div className="w-2 h-2 rounded-full bg-[#27CBCB]"></div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4 justify-center lg:justify-start">
        {tabs.map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`relative px-3 sm:px-4 py-2 text-sm sm:text-md font-medium rounded-lg transition-all
              ${
                active === key
                  ? "text-white bg-[#27CBCB]/20"
                  : "text-gray-400 hover:text-white"
              }`}
          >
            {key}
            {active === key && (
              <motion.span
                layoutId="underline"
                className="absolute left-0 bottom-0 h-1 w-full bg-[#27CBCB]"
              />
            )}
          </button>
        ))}
      </div>
      {active === "all" ? (
        <div className="space-y-6 md:space-y-7 max-w-5xl">
          {Object.entries(categories).map(([group, techs]) => (
            <div key={group} className="space-y-3 sm:space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-300 uppercase tracking-wide text-center lg:text-left">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start cursor-pointer">
                {techs.map((tech) => (
                  <Capsule key={tech.name} tech={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start max-w-4xl"
        >
          {categories[active].map((tech) => (
            <motion.div
              key={tech.name}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Capsule tech={tech} />
            </motion.div>
          ))}
        </motion.div>
      )}
      <div className="space-y-3 sm:space-y-4">
        <p className="font-mono text-sm sm:text-md text-gray-500 text-center lg:text-left">
          {"// Also comfortable with:"}
        </p>
        <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start">
          {others.map((tech) => (
            <motion.div
              key={tech.name}
              whileHover={{ y: -4 }}
              className="flex items-center gap-2 px-3 sm:px-4 py-2
          rounded-lg border border-gray-700/40
          bg-gray-900/30 backdrop-blur cursor-pointer"
            >
              <span className="text-lg text-gray-400">{tech.icon}</span>
              <span className="text-sm text-gray-300">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Stack;