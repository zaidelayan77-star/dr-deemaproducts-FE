import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer style={{ background: 'linear-gradient(135deg, #602B4F, #975595)' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-white/20">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-[150px] h-auto">
                <img className="w-full h-full" src={require("../../assets/logo/logo.svg").default} alt={t("footer.logoAlt")} />
              </div>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex gap-3">
              <Link
                to="#"
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-all"
                aria-label={t("footer.social.instagram")}
              >
                <Instagram className="text-white" size={20} />
              </Link>
              <Link
                to="#"
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-all"
                aria-label={t("footer.social.facebook")}
              >
                <Facebook className="text-white" size={20} />
              </Link>
              <Link
                to="#"
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-all"
                aria-label={t("footer.social.email")}
              >
                <Mail className="text-white" size={20} />
              </Link>
            </div>
          </div>

          <div className="f-col flex justify-between gap-[40px]">
            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              <h3 className="text-white font-bold text-lg">{t("footer.quickLinks.title")}</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link to="/" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.quickLinks.home")}
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.quickLinks.categories")}
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.quickLinks.products")}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.quickLinks.about")}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.quickLinks.contact")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="flex flex-col gap-4">
              <h3 className="text-white font-bold text-lg">{t("footer.contact.title")}</h3>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2">
                  <MapPin className="text-white/80 mt-1 flex-shrink-0" size={18} />
                  <span className="text-white/80 text-sm">
                    {t("footer.contact.address")}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="text-white/80 flex-shrink-0" size={18} />
                  <Link to="tel:+962797494698" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.contact.phone")}
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="text-white/80 flex-shrink-0" size={18} />
                  <Link to="mailto:info@dr-deemaproducts.com" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.contact.email")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex justify-center items-center">
          <p className="text-white/70 text-sm">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}