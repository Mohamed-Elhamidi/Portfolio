import { Link } from "react-router-dom";
import bicolorHome from "../assets/bicolor-home.png";

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-8 bg-[#F7F6F2]">
      <div className="max-w-304 mx-auto">
        <h2 className="text-5xl font-bold text-[#202124] mb-4">Mes projets</h2>

        <p className="text-lg text-[#383838] mb-12">
          Découvrez quelques projets réalisés au cours de mon parcours et de mon
          apprentissage.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Projet Bicolor */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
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
            <h3 className="text-2xl font-bold text-[#202124] mb-3">Bicolor</h3>

            <p className="text-[#383838] mb-4">
              Une application web ludique autour des jeux de reconnaissance et
              de classification des couleurs.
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
            <Link to="/projects/bicolor"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#202124] text-white rounded-lg font-medium hover:bg-[#E9B949] hover:text-[#202124] transition-colors duration-300"
            >
              Voir le projet
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
