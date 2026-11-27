import { Link } from "react-router-dom";
import bicolorHome from "../assets/bicolor-home.png";
import { useTranslation } from "react-i18next";

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section
      id="projects"
      className="py-24 px-8 bg-[#F7F6F2] dark:bg-[#292929]"
    >
      <div className="max-w-304 mx-auto">
        <h2 className="text-5xl font-bold text-[#202124] dark:text-white mb-4">
          {t("projects.title")}
        </h2>

        <p className="text-lg text-[#383838] dark:text-gray-300 mb-12">
          {t("projects.description")}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Projet Bicolor */}
        <div className="bg-white dark:bg-[#383838] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
          {/* Image du projet */}
          <div className="h-56 overflow-hidden">
            <img
              src={bicolorHome}
              alt="Page d'accueil de Bicolor"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>

          {/* Informations du projet */}
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-3">
              Bicolor
            </h3>

            <p className="text-[#383838] dark:text-gray-300 mb-4">
              {t("projects.bicolorDescription")}
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "TypeScript",
                "Tailwind CSS",
                "PHP",
                "Symfony",
                "SQL",
                "Bootstrap",
                "Twig",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm font-medium text-[#202124] bg-[#F7F6F2] rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
            <Link
              to="/projects/bicolor"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#D99B27] text-[#202124]  rounded-lg font-medium hover:bg-[#E9B949] transition-colors duration-300"
            >
              {t("projects.viewProject")}
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
