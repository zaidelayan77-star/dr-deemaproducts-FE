import React from "react";
import { Leaf, Heart, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function OurStory() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Leaf,
      title: t("ourStory.features.natural.title"),
      desc: t("ourStory.features.natural.desc")
    },
    {
      icon: Heart,
      title: t("ourStory.features.crueltyFree.title"),
      desc: t("ourStory.features.crueltyFree.desc")
    },
    {
      icon: Award,
      title: t("ourStory.features.certified.title"),
      desc: t("ourStory.features.certified.desc")
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-pink-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: "#fce7f3", color: "#975595" }}
            >
              <Leaf size={18} />
              <span className="font-medium">{t("ourStory.badge")}</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
            >
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ color: "#602B4F" }}
                className="block"
              >
                {t("ourStory.title1")}
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                style={{ color: "#975595" }}
                className="block"
              >
                {t("ourStory.title2")}
              </motion.span>
            </motion.h2>

            {/* Description Paragraphs */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-gray-600 mb-6 leading-relaxed text-lg"
            >
              {t("ourStory.paragraph1")}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="text-gray-600 mb-10 leading-relaxed text-lg"
            >
              {t("ourStory.paragraph2")}
            </motion.p>

            {/* Feature Cards */}
            <div className="grid grid-cols-3 gap-6">
              {features.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.15, duration: 0.6 }}
                    whileHover={{ y: -8, scale: 1.05 }}
                    className="text-center group"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg"
                      style={{ backgroundColor: "#602B4F" }}
                    >
                      <Icon className="text-white" size={28} />
                    </motion.div>
                    <h4 className="font-bold text-gray-900 mb-1 group-hover:text-[#975595] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.9 }}
              className="rounded-3xl overflow-hidden shadow-2xl relative"
              style={{
                background: "linear-gradient(135deg, #d4a574, #c89a6a)"
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=900&fit=crop"
                alt={t("ourStory.imageAlt")}
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
              />

              {/* Animated Decorative Circles */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute top-8 right-8 w-24 h-24 rounded-full"
                style={{ backgroundColor: "#fde1e8", opacity: 0.7 }}
              />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-12 left-8 w-20 h-20 rounded-full"
                style={{ backgroundColor: "#fde1e8", opacity: 0.7 }}
              />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute top-1/2 left-12 w-16 h-16 rounded-full"
                style={{ backgroundColor: "#fde1e8", opacity: 0.5 }}
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}