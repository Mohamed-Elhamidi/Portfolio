import portrait from "../assets/portrait.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 px-8 bg-white dark:bg-[#202124]">
      <div className="max-w-304 mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-bold text-[#202124] dark:text-white mb-6">
            À propos de moi
          </h2>
          <p className="text-xl text-[#383838] dark:text-gray-300 font-medium mb-10">
            Un parcours construit au fil des expériences, une curiosité toujours
            présente et une nouvelle aventure professionnelle tournée vers le
            <span className="text-[#D4A63D]"> développement web.</span>
          </p>
          <div className="max-w-3xl space-y-6 text-[#383838] dark:text-gray-300 leading-relaxed text-justify">
            <p>
              Mon parcours professionnel a commencé par des études en économie
              et gestion, suivies d'une première expérience dans la comptabilité
              et la facturation. Mais l'informatique a toujours occupé une place
              particulière dans mes centres d'intérêt.
            </p>
            <p>
              À l'époque des Pentium II et IV, je m'intéressais déjà à la
              maintenance informatique : installation de systèmes
              d'exploitation, formatage de PC, installation de Windows et
              remplacement de composants matériels. Le développement web n'était
              pas encore dans mon horizon, mais l'univers informatique
              m'attirait déjà.
            </p>
            <p>
              J'ai ensuite passé 15 années dans le contrôle qualité industriel,
              dans le secteur de la métallurgie. Une expérience qui m'a permis
              de développer rigueur, précision, sens de l'analyse et respect des
              procédures. J'ai également travaillé avec des outils informatiques
              de suivi de production et de qualité, notamment un logiciel de
              GPAO et Excel.
            </p>
            <p>
              L'envie de rejoindre le monde de l'informatique ne m'a cependant
              jamais quitté. Une opportunité de reconversion professionnelle m'a
              finalement permis de franchir le pas et de suivre une formation de
              Développeur Web et Web Mobile (DWWM).
            </p>
            <p>
              Aujourd'hui, je regarde vers l'avenir avec l'envie de continuer à
              apprendre et de relever de nouveaux défis. Si mon parcours et mon
              profil ont retenu votre attention, n'hésitez pas à me contacter.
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
