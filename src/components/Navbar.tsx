import { Sun, Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import LogoME from "../assets/logo-me.png";
import LogoMEdarkMode from "../assets/logo-me-darkMode.png";

type NavbarProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ darkMode, setDarkMode }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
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
    <nav className="sticky top-0 z-50 flex items-center justify-between px-3 sm:px-8 py-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm">
      <button
        onClick={() => handleSectionClick("home")}
        className="flex items-center"
      >
        <img
          src={darkMode ? LogoMEdarkMode : LogoME}
          alt="Logo ME"
          className={`${
            darkMode ? "w-8 h-10" : "w-9 h-10"
          } object-contain scale-240`}
        />
      </button>
      {/* Navigation desktop */}
      <ul className="hidden md:flex items-center gap-8">
        <li>
          <button
            onClick={() => {
              handleSectionClick("home");
              setMenuOpen(false);
            }}
          >
            {t("navbar.home")}
          </button>
        </li>

        <li>
          <button
            onClick={() => {
              handleSectionClick("skills");
              setMenuOpen(false);
            }}
          >
            {t("navbar.skills")}
          </button>
        </li>

        <li>
          <button
            onClick={() => {
              handleSectionClick("projects");
              setMenuOpen(false);
            }}
          >
            {t("navbar.projects")}
          </button>
        </li>

        <li>
          <button
            onClick={() => {
              handleSectionClick("about");
              setMenuOpen(false);
            }}
          >
            {t("navbar.about")}
          </button>
        </li>
        <li>
          <button
            onClick={() => {
              handleSectionClick("contact");
              setMenuOpen(false);
            }}
          >
            {t("navbar.contact")}
          </button>
        </li>
      </ul>

      {/* ===== MENU HAMBURGER ===== */}

      {/* Bouton d'ouverture / fermeture */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden relative z-[70]"
        aria-label="Ouvrir le menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      {/* Liens de navigation mobile */}
      {menuOpen && (
        <ul className="fixed top-0 right-0 z-[60] h-fit max-h-[90vh] overflow-y-auto w-[280px] max-w-[85vw] flex flex-col gap-5 bg-white dark:bg-gray-900 p-6 shadow-xl md:hidden">
          <li>
            <button
              onClick={() => {
                handleSectionClick("home");
                setMenuOpen(false);
              }}
            >
              {t("navbar.home")}
            </button>
          </li>

          <li>
            <button
              onClick={() => {
                handleSectionClick("skills");
                setMenuOpen(false);
              }}
            >
              {t("navbar.skills")}
            </button>
          </li>

          <li>
            <button
              onClick={() => {
                handleSectionClick("projects");
                setMenuOpen(false);
              }}
            >
              {t("navbar.projects")}
            </button>
          </li>

          <li>
            <button
              onClick={() => {
                handleSectionClick("about");
                setMenuOpen(false);
              }}
            >
              {t("navbar.about")}
            </button>
          </li>

          <li>
            <button
              onClick={() => {
                handleSectionClick("contact");
                setMenuOpen(false);
              }}
            >
              {t("navbar.contact")}
            </button>
          </li>
          {/* Sélecteur de langue mobile */}
          <li className="flex items-center gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <span>Langue :</span>

            <button
              onClick={() => i18n.changeLanguage("fr")}
              className={
                i18n.language === "fr"
                  ? "font-semibold text-yellow-500"
                  : "text-gray-500"
              }
            >
              FR
            </button>

            <span className="text-gray-400">|</span>

            <button
              onClick={() => i18n.changeLanguage("en")}
              className={
                i18n.language === "en"
                  ? "font-semibold text-yellow-500"
                  : "text-gray-500"
              }
            >
              EN
            </button>
          </li>

          {/* Dark Mode mobile */}
          <li className="flex items-center gap-3">
            <span>Thème :</span>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Changer le thème"
              className="text-gray-700 dark:text-white hover:text-yellow-500"
            >
              <Sun size={20} />
            </button>
          </li>
        </ul>
      )}
      {/* ===== FIN MENU HAMBURGER ===== */}

      {/* Sélecteur de langue et Dark Mode */}
      <div className="hidden md:flex items-center gap-4">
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
