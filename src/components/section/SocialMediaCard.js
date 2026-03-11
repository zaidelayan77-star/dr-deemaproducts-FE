import React from "react";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function SocialMediaCard() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ scale: 0.88, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full bg-gradient-to-br from-[#602B4F] via-[#7d3780] to-[#975595] rounded-3xl shadow-2xl p-10 text-white overflow-hidden relative"
    >
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-4 mb-5"
      >
        <div className="bg-white/20 backdrop-blur-md rounded-full p-4">
          <Mail className="text-white" size={28} />
        </div>
        <h3 className="text-3xl font-bold">{t("socialCard.title")}</h3>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-purple-100 mb-8 text-lg"
      >
        {t("socialCard.description")}
      </motion.p>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-6 justify-center lg:justify-start"
      >
        {["IG", "FB", "TW"].map((social, i) => (
          <motion.button
            key={social}
            whileHover={{ scale: 1.25, rotate: 12 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="bg-white/20 hover:bg-white/35 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold shadow-lg"
            aria-label={t(`socialCard.platforms.${social}`)}
          >
            {social}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}