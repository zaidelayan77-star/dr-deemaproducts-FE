import React from "react";
import { motion } from "framer-motion";
import { Leaf, TestTube, Heart, Award, Target, Lightbulb, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import TransformSection from "../section/TransformSection";

export default function AboutUs() {
  const { t } = useTranslation();

  const values = [
    {
      icon: Leaf,
      title: t("about.value1.title"),
      description: t("about.value1.desc")
    },
    {
      icon: TestTube,
      title: t("about.value2.title"),
      description: t("about.value2.desc")
    },
    {
      icon: Heart,
      title: t("about.value3.title"),
      description: t("about.value3.desc")
    },
    {
      icon: Award,
      title: t("about.value4.title"),
      description: t("about.value4.desc")
    }
  ];

  return (
    <>
      <section className="overflow-hidden bg-gradient-to-b from-pink-50 via-purple-50/30 to-pink-50">
        {/* Natural Beauty Elevated */}
        <div className="px-6 py-20 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm font-semibold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
                >
                  ✦ {t("about.introduction")}
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-5xl md:text-6xl font-bold leading-tight"
                >
                  {t("about.heroTitle").split(",")[0]},
                  <br />
                  <span className="bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">
                    {t("about.heroTitle").split(",")[1]}
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-lg text-gray-600 leading-relaxed max-w-xl"
                >
                  {t("about.heroText")}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="grid grid-cols-2 gap-8 pt-6"
                >
                  <div>
                    <div className="text-5xl font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">5+</div>
                    <div className="text-gray-600 mt-1">{t("about.years")}</div>
                  </div>
                  <div>
                    <div className="text-5xl font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">10K+</div>
                    <div className="text-gray-600 mt-1">{t("about.customers")}</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Decorative Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 }}
                className="relative"
              >
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  className="w-100 h-auto-res w-[615px] h-[750px] rounded-3xl shadow-2xl overflow-hidden"
                >
                  <img className="w-full h-full" src={require("../../assets/images/about1.jpg")} alt="" />
                  <Sparkles className="absolute top-10 left-10 w-16 h-16 text-white/30" />
                  <Sparkles className="absolute bottom-20 right-16 w-12 h-12 text-white/20" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Meet Dr. Deema Alzoubi */}
        <div className="px-6 py-20 md:px-12 lg:px-20 bg-gradient-to-b from-transparent via-purple-50/50 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Decorative Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="order-2 lg:order-1"
              >
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                  className="w-100 h-auto-res w-[615px] h-[750px] rounded-3xl shadow-2xl overflow-hidden"
                >
                  <img className="w-full h-full" src={require("../../assets/images/about2.jpg")} alt="" />
                  <Sparkles className="absolute top-1/4 left-1/3 w-20 h-20 text-white/20" />
                </motion.div>
              </motion.div>

              {/* Right Content */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8 order-1 lg:order-2"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm font-semibold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
                >
                  ✦ {t("about.founder")}
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
                >
                  {t("about.meetDr")}
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-5 text-gray-600 text-lg leading-relaxed"
                >
                  <p>{t("about.drBio1")}</p>
                  <p>{t("about.drBio2")}</p>
                </motion.div>

                {/* Mission & Philosophy */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="space-y-8 pt-6"
                >
                  <motion.div whileHover={{ x: 10 }} className="flex gap-5">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                      style={{ background: "linear-gradient(135deg, #602B4F, #975595)" }}>
                      <Target className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent mb-2">
                        {t("about.missionTitle")}
                      </h4>
                      <p className="text-gray-600">{t("about.mission")}</p>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ x: 10 }} className="flex gap-5">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                      style={{ background: "linear-gradient(135deg, #602B4F, #975595)" }}>
                      <Lightbulb className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent mb-2">
                        {t("about.philosophyTitle")}
                      </h4>
                      <p className="text-gray-600">{t("about.philosophy")}</p>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* What We Stand For */}
        <div className="px-6 py-20 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 space-y-4"
            >
              <p className="text-sm font-semibold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">
                ✦ {t("about.values")}
              </p>
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">
                {t("about.standFor")}
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                {t("about.valuesText")}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ y: -12, scale: 1.05 }}
                    className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-purple-100 group cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-xl mx-auto"
                      style={{ background: "linear-gradient(135deg, #602B4F, #975595)" }}
                    >
                      <Icon className="w-9 h-9 text-white" strokeWidth={2} />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 text-center leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <TransformSection />
    </>
  );
}