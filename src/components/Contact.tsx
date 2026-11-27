import GmailLogo from "../assets/logos/gmail.png";
//import LinkedinLogo from "../assets/logos/linkedin.png";
import GithubLogo from "../assets/logos/github.png";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();
  return (
    <section id="contact" className="py-24 px-8 bg-[#FFF0C2] dark:bg-[#383838]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-6">
          {t("contact.title")}
        </h2>

        <p className="text-lg text-[#383838] dark:text-gray-300 mb-12 max-w-2xl">
          {t("contact.description")}
        </p>

        <div className="flex items-center gap-8">
          <a href="mailto:mohamed.elhamidi2014@gmail.com">
            <img
              src={GmailLogo}
              alt="Gmail"
              className="w-12 h-12 object-contain"
            />
          </a>
          <a
            href="https://github.com/Mohamed-Elhamidi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={GithubLogo}
              alt="GitHub"
              className="w-12 h-12 object-contain dark:bg-amber-50 dark:rounded-sm dark:p-1"
            />
          </a>
          {/*
          <img src={LinkedinLogo} alt="LinkedIn" className="w-12 h-12 object-contain" /> 
          */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
