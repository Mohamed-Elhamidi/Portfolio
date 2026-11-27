import portrait from "../assets/portrait.jpg";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 px-8 bg-white dark:bg-[#202124]">
      <div className="max-w-304 mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-bold text-[#202124] dark:text-white mb-6">
            {t("about.title")}
          </h2>
          <p className="text-xl text-[#383838] dark:text-gray-300 font-medium mb-10">
            {t("about.intro")}{" "}
            <span className="text-[#D4A63D]">{t("about.introHighlight")}</span>
          </p>
          <div className="max-w-3xl space-y-6 text-[#383838] dark:text-gray-300 leading-relaxed text-justify">
            <p>
            {t("about.paragraph1")}
            </p>
            <p>
            {t("about.paragraph2")}
            </p>
            <p>
            {t("about.paragraph3")}
            </p>
            <p>
            {t("about.paragraph4")}
            </p>
            <p>
            {t("about.paragraph5")}
            </p>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src={portrait}
            alt="Portrait de moi"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
