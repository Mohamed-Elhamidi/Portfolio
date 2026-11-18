import { Sun } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

type NavbarProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ darkMode, setDarkMode }: NavbarProps) => {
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
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm">
      <button
        onClick={() => handleSectionClick("home")}
        className="text-2xl text-yellow-500"
      >
        Mon Portfolio.
      </button>
      <ul className="flex items-center gap-8">
        <li>
          <button onClick={() => handleSectionClick("home")}>Accueil</button>
        </li>

        <li>
          <button onClick={() => handleSectionClick("skills")}>
            Compétences
          </button>
        </li>

        <li>
          <button onClick={() => handleSectionClick("projects")}>
            Projets
          </button>
        </li>

        <li>
          <button onClick={() => handleSectionClick("about")}>À propos</button>
        </li>
        <li>
          <button onClick={() => handleSectionClick("contact")}>Contact</button>
        </li>
      </ul>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button className="font-semibold text-yellow-500">FR</button>

          <span className="text-gray-400">|</span>

          <button className="text-gray-500 hover:text-yellow-500">EN</button>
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
