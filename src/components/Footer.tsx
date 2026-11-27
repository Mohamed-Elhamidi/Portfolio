import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
    return (
      <footer className="bg-[#D99B27] dark:bg-[#202124] py-6 px-8">
        <p className="text-center text-[#202124] dark:text-white/80 text-sm">
          © 2026 Mohamed ELHAMIDI {t("footer.copyright")}
        </p>
      </footer>
    );
  };
  
  export default Footer;
  