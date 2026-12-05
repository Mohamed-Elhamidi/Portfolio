import me1 from "../assets/me1.png";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-8 relative overflow-hidden
      bg-[radial-gradient(circle_at_80%_25%,#FDE8A7_0%,transparent_45%),linear-gradient(135deg,#E99A45_0%,#F7B733_50%,#FDE08D_100%)]
      dark:bg-[radial-gradient(circle_at_80%_25%,#383838_0%,transparent_45%),linear-gradient(135deg,#202124_0%,#292929_50%,#383838_100%)]"
    >
      {/* Halo lumineux à gauche */}
      {/* Mosaïque géométrique décorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Formes en haut à gauche */}
        <div className="absolute -top-16 -left-12 w-56 h-40 rounded-full bg-yellow-200/50" />
        <div className="absolute top-0 left-44 w-36 h-24 rounded-b-[50px] bg-orange-300/30" />
        <div className="absolute top-10 left-72 w-24 h-24 rounded-full bg-yellow-100/50" />

        {/* Formes en haut à droite */}
        <div className="absolute -top-12 right-24 w-52 h-32 rounded-b-[60px] bg-yellow-100/40" />
        <div className="absolute top-20 right-0 w-44 h-32 rounded-l-[60px] bg-orange-300/30" />

        {/* Formes en bas */}
        <div className="absolute bottom-0 left-16 w-40 h-24 rounded-t-[50px] bg-orange-300/25" />
        <div className="absolute -bottom-16 left-[35%] w-56 h-40 rounded-t-full bg-yellow-100/40" />
        <div className="absolute bottom-0 right-20 w-52 h-28 rounded-t-[50px] bg-orange-300/25" />
      </div>

      {/* Halo lumineux à droite */}

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Partie gauche : présentation */}
        <div>
          <p className="text-[#202124] dark:text-white font-semibold mb-4">
          {t("hero.greeting")}
          </p>

          <h1 className="text-5xl font-bold text-[#202124] dark:text-white mb-4">
          {t("hero.title")}
          </h1>

          <p className="text-lg text-[#383838] dark:text-gray-200 max-w-xl mb-8">
          {t("hero.description")}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-[#202124] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#383838] hover:scale-105 transition-all duration-300 shadow-lg dark:bg-white dark:text-[#202124] dark:hover:bg-gray-200"
            >
              {t("hero.projectsButton")}
            </a>

            <a
              href="#contact"
              className="border-2 border-[#202124] text-[#202124] px-6 py-3 rounded-lg font-semibold hover:bg-[#202124] hover:text-white hover:scale-105 transition-all duration-300 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-[#202124]"
            >
              {t("hero.contactButton")}
            </a>
          </div>
        </div>

        {/* Partie droite : emplacement de la photo */}
        {/* Partie droite : photo avec halo lumineux */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Lumière derrière la photo */}
            <div className="absolute inset-[-50%] bg-[radial-gradient(ellipse_at_center,_rgba(255,235,130,1)_0%,_rgba(255,235,130,0.65)_30%,_rgba(255,235,130,0.2)_55%,_rgba(245,204,82,0)_75%)] dark:hidden" />
            {/* Photo */}
            <div className="relative z-10 w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/70 shadow-2xl">
              <img
                src={me1}
                alt="Portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
