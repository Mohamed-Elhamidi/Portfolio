import { Sun } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import LogoME from "../assets/logo-me.png";

type NavbarProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ darkMode, setDarkMode }: NavbarProps) => {
  const { t } = useTranslation();
  console.log("Dark mode :", darkMode);
  const location = useLocation();
  const navigate = useNavigate();
  const handleSectionClick = (sectionId: string) => {
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const sectionId = location.hash.substring(1);

      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location.pathname, location.hash]);
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm">
      <button
  onClick={() => handleSectionClick("home")}
  className="flex items-center"
>
  <img
    src={LogoME}
    alt="Logo ME"
    className="w-10 h-10 object-contain scale-200"
  />
</button>
      <ul className="flex items-center gap-8">
        <li>
          <button onClick={() => handleSectionClick("home")}>
            {t("navbar.home")}
          </button>
        </li>

        <li>
          <button onClick={() => handleSectionClick("skills")}>
          {t("navbar.skills")}
          </button>
        </li>

        <li>
          <button onClick={() => handleSectionClick("projects")}>
          {t("navbar.projects")}
          </button>
        </li>

        <li>
          <button onClick={() => handleSectionClick("about")}>
          {t("navbar.about")}
            </button>
        </li>
        <li>
          <button onClick={() => handleSectionClick("contact")}>
          {t("navbar.contact")}
            </button>
        </li>
      </ul>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => i18n.changeLanguage("fr")}
            className={`${
              i18n.language === "fr"
                ? "font-semibold text-yellow-500"
                : "text-gray-500 hover:text-yellow-500"
            }`}
          >
            FR
          </button>

          <span className="text-gray-400">|</span>

          <button
            onClick={() => i18n.changeLanguage("en")}
            className={`${
              i18n.language === "en"
                ? "font-semibold text-yellow-500"
                : "text-gray-500 hover:text-yellow-500"
            }`}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          aria-label="Changer le thème"
          onClick={() => setDarkMode(!darkMode)}
          className="text-gray-700 hover:text-yellow-500"
        >
          <Sun size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
