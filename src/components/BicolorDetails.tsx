import bicolorHome from "../assets/bicolor-home.png";
import guessColor from "../assets/guess-color.png";
import clasifyColor from "../assets/clasify-color.png";
import guessHexaColor from "../assets/guess-hexa-color.png";
import speedColor from "../assets/speedColor.png";
import adminComments from "../assets/admin-comments.png";
import adminLogin from "../assets/admin-login.png";
import adminUsers from "../assets/admin-users.png";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

function BicolorDetails() {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main>
      <section className="bg-[#F7F6F2] dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Partie gauche : présentation */}
          <div>
            <p className="text-yellow-600 font-semibold mb-4">
              {t("bicolor.projectType")}
            </p>

            <h1 className="text-5xl font-bold text-[#202124] dark:text-white mb-6">
              Bicolor
            </h1>

            <p className="text-xl text-[#383838] dark:text-gray-300 leading-relaxed mb-8">
              {t("bicolor.description")}
            </p>

            <div className="flex flex-wrap gap-4">
              <span className="bg-white  dark:bg-[#383838] text-[#202124] dark:text-white px-4 py-2 rounded-full font-medium border border-[#EAE7DF] dark:border-[#555555]">
                React
              </span>
              <span className="bg-white dark:bg-[#383838] text-[#202124] dark:text-white px-4 py-2 rounded-full font-medium border border-[#EAE7DF] dark:border-[#555555]">
                TypeScript
              </span>
              <span className="bg-white dark:bg-[#383838] text-[#202124] dark:text-white px-4 py-2 rounded-full font-medium border border-[#EAE7DF] dark:border-[#555555]">
                Symfony
              </span>
            </div>
          </div>

          {/* Partie droite : capture du projet */}
          <div>
            <img
              src={bicolorHome}
              alt="Page d'accueil du jeu Bicolor"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Section : Les jeux */}
      <section className="bg-white dark:bg-[#202124] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
              {t("bicolor.gamesLabel")}
            </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              {t("bicolor.gamesTitle")}
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              {t("bicolor.gamesDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Jeu 1 */}
            <div className="bg-[#F7F6F2] dark:bg-[#292929] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#444444]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white  mb-4">
                Guess the Color
              </h3>
              <img
                src={guessColor}
                alt="Aperçu du jeu Guess the Color"
                className="w-full h-64 object-contain rounded-xl mb-5"
              />
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed">
                {t("bicolor.guessColorDescription")}
              </p>
            </div>

            {/* Jeu 2 */}
            <div className="bg-[#F7F6F2] dark:bg-[#292929]  p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#444444]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Classify Color
              </h3>
              <img
                src={clasifyColor}
                alt="Aperçu du jeu Guess the Color"
                className="w-full h-64 object-contain rounded-xl mb-5"
              />
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed">
                {t("bicolor.classifyColorDescription")}
              </p>
            </div>

            {/* Jeu 3 */}
            <div className="bg-[#F7F6F2] dark:bg-[#292929] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#444444]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Guess the Hexa Color
              </h3>
              <img
                src={guessHexaColor}
                alt="Aperçu du jeu Guess the Color"
                className="w-full h-64 object-contain rounded-xl mb-5"
              />
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed">
                {t("bicolor.guessHexaColorDescription")}
              </p>
            </div>

            {/* Jeu 4 */}
            <div className="bg-[#F7F6F2] dark:bg-[#292929]  p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#444444]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Speed Color
              </h3>
              <img
                src={speedColor}
                alt="Aperçu du jeu Guess the Color"
                className="w-full h-64 object-contain rounded-xl mb-5"
              />
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed">
                {t("bicolor.speedColorDescription")}
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10">
            {t("bicolor.scoresNote")}
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
              {t("bicolor.featuresLabel")}
            </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              {t("bicolor.featuresTitle")}
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              {t("bicolor.featuresDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                {t("bicolor.playerArea")}
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                {t("bicolor.playerDescription")}
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• {t("bicolor.accountCreation")}</li>
                <li>• {t("bicolor.gamesAccess")}</li>
                <li>• {t("bicolor.scoreViewing")} </li>
                <li>• {t("bicolor.profileManagement")} </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                {t("bicolor.adminArea")}
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                {t("bicolor.adminDescription")}
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• {t("bicolor.userManagement")} </li>
                <li>• {t("bicolor.accountCreationModification")} </li>
                <li>• {t("bicolor.userDeletion")} </li>
                <li>• {t("bicolor.gamesListManagement")} </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] dark:bg-[#202124] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
              {t("bicolor.administrationLabel")}
            </p>

            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              {t("bicolor.administrationTitle")}
            </h2>

            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              {t("bicolor.administrationDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Carte de gauche : Gestion des utilisateurs */}
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                {t("bicolor.administrationUserManagementTitle")}
              </h3>

              <p className="text-[#383838] dark:text-gray-300  leading-relaxed mb-5">
                {t("bicolor.administrationUserManagementDescription")}
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300 mb-6">
                <li>{t("bicolor.administrationUserView")}</li>
                <li>{t("bicolor.administrationUserEdit")}</li>
                <li>{t("bicolor.administrationUserDelete")}</li>
                <li>{t("bicolor.administrationUserAdd")}</li>
              </ul>

              <img
                src={adminUsers}
                alt="Liste des utilisateurs dans le back-office Bicolor"
                className="w-full rounded-xl border border-[#EAE7DF]"
              />
            </div>

            {/* Carte de droite : Authentification et commentaires */}
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm flex flex-col gap-6">
              <div>
                <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                {t("bicolor.administrationAuthTitle")}
                </h3>

                <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-4">
                {t("bicolor.administrationAuthDescription")}
                </p>
                <img
                  src={adminLogin}
                  alt="Page de connexion administrateur du back-office Bicolor"
                  className="w-full rounded-xl border border-[#EAE7DF]"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                {t("bicolor.administrationCommentsTitle")}
                </h3>

                <img
                  src={adminComments}
                  alt="Liste des commentaires dans le back-office Bicolor"
                  className="w-full rounded-xl border border-[#EAE7DF]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
            {t("bicolor.stackLabel")}
            </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
            {t("bicolor.stackTitle")}
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
            {t("bicolor.stackDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Frontend
              </h3>
              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• React</li>
                <li>• JavaScript</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Backend
              </h3>
              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• PHP</li>
                <li>• Symfony</li>
                <li>• SQL</li>
              </ul>
            </div>

            {/* Back-office */}
            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Back-office
              </h3>
              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• Twig</li>
                <li>• Bootstrap</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] dark:bg-[#202124] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
            {t("bicolor.experienceLabel")}
              </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
            {t("bicolor.experienceTitle")}
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
            {t("bicolor.experienceDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
              {t("bicolor.teamDevelopment")}
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
              {t("bicolor.teamDescription")}
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• {t("bicolor.teamTask1")} </li>
                <li>• {t("bicolor.teamTask2")} </li>
                <li>• {t("bicolor.teamTask3")} </li>
                <li>
                  • {t("bicolor.teamTask4")}
                </li>
              </ul>
            </div>
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
              {t("bicolor.personalDevelopment")}
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
              {t("bicolor.personalDescription")}
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• {t("bicolor.personalTask1")} </li>
                <li>• {t("bicolor.personalTask2")} </li>
                <li>• 	{t("bicolor.personalTask3")} </li>
                <li>• {t("bicolor.personalTask4")} </li>
                <li>• 	{t("bicolor.personalTask5")} </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
            {t("bicolor.githubLabel")}
              </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
            {t("bicolor.githubTitle")}
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
            {t("bicolor.githubDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Frontend
              </h3>
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
              {t("bicolor.githubFrontendDescription")}
              </p>
              <a
                href="https://github.com/Mohamed-Elhamidi/Pro-Project-Oclock-Bicolor-Front"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#E9B949] dark:bg-[#F7F2E8] text-[#202124] px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition-colors"
              >
                {t("bicolor.githubButton")}
              </a>
            </div>

            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Backend
              </h3>
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
              {t("bicolor.githubBackendDescription")}
              </p>
              <a
                href="https://github.com/Mohamed-Elhamidi/Pro-Project-Oclock-Bicolor-Back"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#E9B949] dark:bg-[#F7F2E8] text-[#202124] px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition-colors"
              >
                	{t("bicolor.githubButton")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BicolorDetails;
