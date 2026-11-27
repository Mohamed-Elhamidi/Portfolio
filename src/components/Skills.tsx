import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaSymfony,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaYoutube,
} from "react-icons/fa";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
import {
  Lightbulb,
  Users,
  RefreshCw,
  Target,
  Zap,
  ShieldCheck,
  ClipboardCheck,
  Database,
  ShoppingBag,
  Image,
  Video,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const Skills = () => {
  const { t } = useTranslation();
  return (
    <section id="skills" className="scroll-mt-18 pt-8 pb-16 px-8 bg-white dark:bg-[#202124]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-[#202124] dark:text-white mb-4">
        {t("skills.title")}
        </h2>

        <p className="text-[#383838] dark:text-gray-300 mb-12">
        {t("skills.description")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Frontend */}
          <div className="bg-[#F7F6F2] dark:bg-[#292929] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#444444] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xl font-bold mb-6 text-[#202124] dark:text-white">
            {t("skills.frontend")}
              </h3>
            <ul className="grid grid-cols-2 gap-3">
              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaHtml5 className="text-6xl text-orange-600" />
                HTML5
              </li>  

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaCss3Alt className="text-6xl text-blue-500" />
                CSS3
              </li>

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaJs className="text-6xl text-yellow-500" />
                JavaScript
              </li>

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaReact className="text-6xl text-cyan-500" />
                React
              </li>

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <SiTypescript className="text-6xl text-blue-600" />
                TypeScript
              </li>

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <SiTailwindcss className="text-6xl text-cyan-400" />
                Tailwind CSS
              </li>
            </ul>
          </div>

          {/* Backend & outils */}
          <div className="bg-[#F7F6F2] dark:bg-[#292929] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#444444] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            {/* Backend */}
            <h3 className="text-xl font-bold mb-6 text-[#202124] dark:text-white">
            {t("skills.backend")}
              </h3>

            <ul className="grid grid-cols-2 gap-3 mb-8">
              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg"
                  alt="PHP"
                  className="w-12 h-8 object-contain"
                />
                PHP
              </li>

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaSymfony className="text-6xl text-[#202124] dark:text-white" />
                Symfony
              </li>

              <li className="col-span-2 w-1/2 justify-self-center flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaDatabase className="text-6xl text-blue-600" />
                SQL
              </li>
            </ul>

            {/* Outils */}
            <h3 className="text-xl font-bold mb-6 text-[#202124] dark:text-white">
            {t("skills.tools")}
            </h3>

            <ul className="grid grid-cols-2 gap-3">
              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaGitAlt className="text-6xl text-orange-600" />
                Git
              </li>

              <li className="flex items-center gap-4 bg-white dark:bg-[#383838] p-3 rounded-xl border border-[#EAE7DF] dark:border-[#555555] hover:border-[#E9B949] transition-colors duration-300 font-medium text-[#202124] dark:text-white">
                <FaGithub className="text-6xl text-[#202124] dark:text-white" />
                GitHub
              </li>
            </ul>
          </div>
          {/* Qualités personnelles */}
          <div className="bg-[#F7F6F2] dark:bg-[#292929] p-6 rounded-2xl border border-[#EAE7DF] dark:border-[#444444] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xl font-bold mb-2 text-[#202124] dark:text-white">
            {t("skills.personalQualities")}
            </h3>

            <p className="text-sm text-[#666666] dark:text-gray-300 mb-6">
            {t("skills.personalQualitiesDescription")}
            </p>

            <ul className="grid grid-cols-2 gap-4">
              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Lightbulb className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.curiosity")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Users className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.teamwork")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <RefreshCw className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.adaptability")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Target className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.perseverance")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Zap className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.proactivity")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <ShieldCheck className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.rigor")}
              </li>
            </ul>
          </div>
          {/* Compétences transverses */}
          <div className="bg-[#F7F6F2] dark:bg-[#292929] p-6 rounded-2xl border border-[#EAE7DF] dark:border-[#444444] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xl font-bold mb-2 text-[#202124] dark:text-white">
            {t("skills.softSkills")}
            </h3>

            <p className="text-sm text-[#666666] dark:text-gray-300 mb-6">
            {t("skills.softSkillsDescription")}
            </p>

            <ul className="grid grid-cols-2 gap-4">
              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <ClipboardCheck className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.qualityControl")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Database className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                ERP
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <ShoppingBag className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.amazon")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Image className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                Photoshop
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <Video className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.videoEditing")}
              </li>

              <li className="flex items-center gap-2 group text-[#202124] dark:text-white">
                <FaYoutube className="text-[#B58A2A] size-5 transition-transform duration-300 group-hover:-translate-y-1" />
                {t("skills.youtubeCreation")}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
