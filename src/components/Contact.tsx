import GmailLogo from "../assets/logos/gmail.png";
import LinkedinLogo from "../assets/logos/linkedin.png";
import GithubLogo from "../assets/logos/github.png";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-8 bg-[#FFF0C2] dark:bg-[#383838]">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-[#202124] dark:text-white mb-6">
          Me contacter
        </h2>

        <p className="text-lg text-[#383838] dark:text-gray-300 mb-12 max-w-2xl">
          Vous avez un projet ou souhaitez en savoir plus sur mon parcours ?
          Je serai ravi d'échanger avec vous.
        </p>

        <div className="flex items-center gap-8">
          <img src={GmailLogo} alt="Gmail" className="w-12 h-12 object-contain" />

          <img src={GithubLogo} alt="GitHub" className="w-12 h-12 object-contain dark:bg-amber-50 dark:rounded-sm dark:p-1" />

          <img src={LinkedinLogo} alt="LinkedIn" className="w-12 h-12 object-contain" />
        </div>

      </div>
    </section>
  );
};

export default Contact;