import bicolorHome from "../assets/bicolor-home.png";
import guessColor from "../assets/guess-color.png";
import clasifyColor from "../assets/clasify-color.png";
import guessHexaColor from "../assets/guess-hexa-color.png";
import speedColor from "../assets/speedColor.png";
import adminComments from "../assets/admin-comments.png";
import adminLogin from "../assets/admin-login.png";
import adminUsers from "../assets/admin-users.png";
import { useEffect } from "react";

function BicolorDetails() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main>
      <section className="bg-[#F7F6F2] dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Partie gauche : présentation */}
          <div>
            <p className="text-yellow-600 font-semibold mb-4">PROJET WEB</p>

            <h1 className="text-5xl font-bold text-[#202124] dark:text-white mb-6">Bicolor</h1>

            <p className="text-xl text-[#383838] dark:text-gray-300 leading-relaxed mb-8">
              Un projet ludique autour de la reconnaissance des couleurs, qui
              combine réflexion, observation et connaissances des couleurs.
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
            <p className="text-yellow-600 font-semibold mb-3">LES JEUX</p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              Quatre défis autour des couleurs
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Observation, logique et rapidité : testez vos connaissances à
              travers quatre jeux complémentaires.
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
                Une couleur apparaît à l'écran. Retrouvez son code hexadécimal
                parmi quatre propositions.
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
                Classez des carrés d'une même teinte, déclinée en plusieurs
                nuances, de la plus claire à la plus foncée.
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
                Un nom de couleur apparaît, par exemple « chartreuse ».
                Retrouvez la couleur correspondante parmi quatre choix.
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
                Reprenez le principe de Guess the Color, mais cette fois
                contre-la-montre ! Plus vous répondez vite et correctement, plus
                vous gagnez de points. Le chronomètre s'accélère à chaque
                manche.
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10">
            Les scores sont enregistrés à l'issue de 10 manches.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">
              FONCTIONNALITÉS
            </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              Bien plus qu'un jeu de couleurs
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Une plateforme qui permet aux joueurs de créer leur compte, de
              relever des défis et de suivre leurs résultats.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Espace joueur
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                Chaque joueur dispose de son propre compte pour accéder à la
                plateforme et profiter des différents défis.
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• Création de compte et connexion</li>
                <li>• Accès aux quatre jeux</li>
                <li>• Consultation des scores</li>
                <li>• Gestion du profil personnel</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Espace administrateur
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                Un espace dédié à l'administration de la plateforme, permettant
                de gérer les utilisateurs et les jeux.
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• Gestion des utilisateurs</li>
                <li>• Création et modification des comptes</li>
                <li>• Suppression des utilisateurs</li>
                <li>• Gestion de la liste des jeux</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] dark:bg-[#202124] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">ADMINISTRATION</p>

            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              Back-office et gestion des utilisateurs
            </h2>

            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Une interface dédiée à l'administration de la plateforme et à la
              gestion des comptes utilisateurs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Carte de gauche : Gestion des utilisateurs */}
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Gestion des utilisateurs
              </h3>

              <p className="text-[#383838] dark:text-gray-300  leading-relaxed mb-5">
                L'administrateur dispose de plusieurs actions pour gérer les
                comptes :
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300 mb-6">
                <li>• Voir les informations d'un utilisateur</li>
                <li>• Modifier un compte</li>
                <li>• Supprimer un utilisateur</li>
                <li>• Ajouter un nouvel utilisateur</li>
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
                  Authentification administrateur
                </h3>

                <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-4">
                  Accès sécurisé à l'espace d'administration grâce à un système
                  d'identification par identifiant et mot de passe.
                </p>
                <img
                  src={adminLogin}
                  alt="Page de connexion administrateur du back-office Bicolor"
                  className="w-full rounded-xl border border-[#EAE7DF]"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                  Gestion des commentaires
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
              STACK TECHNIQUE
            </p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              Technologies utilisées
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Les technologies et outils utilisés pour concevoir et développer
              la plateforme Bicolor.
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
            <p className="text-yellow-600 font-semibold mb-3">MON EXPÉRIENCE</p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              Mon rôle et mes contributions
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Un projet réalisé en équipe, puis enrichi par un travail personnel
              en autonomie.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Développement en équipe
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                Dans le cadre de ma formation, j'ai participé au développement
                de Bicolor au sein d'une équipe. Mon rôle principal était le
                développement frontend, avec une collaboration régulière avec
                l'équipe backend.
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• Développement de l'interface utilisateur</li>
                <li>• Intégration des différentes pages et fonctionnalités</li>
                <li>• Collaboration avec l'équipe backend</li>
                <li>
                  • Participation aux échanges et à l'organisation du projet
                </li>
              </ul>
            </div>
            <div className="bg-white dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555] shadow-sm">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-5">
                Évolution personnelle
              </h3>

              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                Après ma formation, j'ai décidé de reprendre le projet Bicolor
                afin de poursuivre mon apprentissage en autonomie. J'ai ainsi
                conçu et développé un quatrième jeu : Speed Color.
              </p>

              <ul className="space-y-3 text-[#383838] dark:text-gray-300">
                <li>• Conception des règles et du fonctionnement du jeu</li>
                <li>• Développement de l'interface frontend</li>
                <li>• Développement de la logique backend</li>
                <li>• Gestion du chronomètre et du système de points</li>
                <li>• Intégration du jeu dans la plateforme existante</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-[#292929] py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-yellow-600 font-semibold mb-3">GITHUB</p>
            <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-4">
              Découvrir le code source
            </h2>
            <p className="text-[#383838] dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Consultez les dépôts GitHub du projet Bicolor, organisés en deux
              parties distinctes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Frontend
              </h3>
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                Retrouvez le code source de l'interface utilisateur développée
                avec React et TypeScript.
              </p>
              <a
                href="https://github.com/Mohamed-Elhamidi/Pro-Project-Oclock-Bicolor-Front"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#E9B949] dark:bg-[#F7F2E8] text-[#202124] px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition-colors"
              >
                Voir le dépôt GitHub
              </a>
            </div>

            <div className="bg-[#F7F6F2] dark:bg-[#383838] p-8 rounded-2xl border border-[#EAE7DF] dark:border-[#555555]">
              <h3 className="text-2xl font-bold text-[#202124] dark:text-white mb-4">
                Backend
              </h3>
              <p className="text-[#383838] dark:text-gray-300 leading-relaxed mb-6">
                Retrouvez le code source de la partie serveur développée avec
                PHP et Symfony.
              </p>
              <a
                href="https://github.com/Mohamed-Elhamidi/Pro-Project-Oclock-Bicolor-Back"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#E9B949] dark:bg-[#F7F2E8] text-[#202124] px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition-colors"
              >
                Voir le dépôt GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BicolorDetails;
