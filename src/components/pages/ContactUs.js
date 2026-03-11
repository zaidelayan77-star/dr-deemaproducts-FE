import React from "react";
import ContactUsForm from "../section/ContactUsForm";
import ContactInformationSection from "../section/ContactInformationSection";
import SocialMediaCard from "../section/SocialMediaCard";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function ContactUs() {
  const { t } = useTranslation();

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative py-24 px-4 text-center text-white bg-[linear-gradient(to_bottom,#602B4F,#975595,#d4a574)] overflow-hidden"
      >
        <motion.h1
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold mb-4"
        >
          {t("contact.hero.title")}
        </motion.h1>
        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl max-w-2xl mx-auto opacity-90"
        >
          {t("contact.hero.subtitle")}
        </motion.p>
      </motion.section>

      <section className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 py-16 px-4 ovhidden">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ x: -120, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <ContactUsForm />
            </motion.div>

            <motion.div
              initial={{ x: 120, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <ContactInformationSection />
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20"
          >
            <SocialMediaCard />
          </motion.div>
        </div>
      </section>
    </>
  );
}