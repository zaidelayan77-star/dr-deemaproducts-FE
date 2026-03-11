import React from "react";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function HeroHomeSection() {
    const { t } = useTranslation();

    const stats = [
        { number: "100%", label: t("hero.stats.natural") },
        { number: "50K+", label: t("hero.stats.customers") }
    ];

    return (
        <section className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 px-6 py-12 md:px-12 lg:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -120 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="space-y-8"
                    >

                        <motion.div
                            initial={{ opacity: 0, y: -40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium shadow-md"
                            style={{ backgroundColor: "#f3e8ff", color: "#602B4F" }}
                        >
                            <Sparkles className="w-5 h-5" fill="#975595" />
                            <span>{t("hero.badge")}</span>
                        </motion.div>

                        {/* Main Heading */}
                        <div className="space-y-0">
                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.9 }}
                                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-none"
                                style={{ color: "#602B4F" }}
                            >
                                {t("hero.title1")}
                            </motion.h1>
                            <motion.h2
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7, duration: 0.9 }}
                                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-none mt-2"
                                style={{ color: "#975595" }}
                            >
                                {t("hero.title2")}
                            </motion.h2>
                        </div>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="text-lg md:text-xl text-gray-700 max-w-lg leading-relaxed"
                        >
                            {t("hero.description")}
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2 }}
                            className="flex flex-wrap gap-5"
                        >
                            <Link
                                to="/categories"
                                className="px-10 py-5 rounded-full font-bold text-white shadow-xl transition-all hover:shadow-2xl"
                                style={{
                                    background: "linear-gradient(135deg, #602B4F, #975595)",
                                    boxShadow: "0 10px 30px rgba(96, 43, 79, 0.3)"
                                }}
                                whileHover={{ scale: 1.05, y: -4 }}
                            >
                                {t("hero.buttons.shop")}
                            </Link>

                            <Link
                                to="/about"
                                className="px-10 py-5 rounded-full font-bold border-2 transition-all hover:bg-[#f3e8ff]"
                                style={{ color: "#602B4F", borderColor: "#975595" }}
                                whileHover={{ scale: 1.05 }}
                            >
                                {t("hero.buttons.learnMore")}
                            </Link>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.4 }}
                            className="flex flex-wrap gap-12 pt-8"
                        >
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.5 + i * 0.2 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    <div className="text-5xl font-bold" style={{ color: "#602B4F" }}>
                                        {stat.number}
                                    </div>
                                    <div className="text-sm text-gray-600 mt-1 font-medium">{stat.label}</div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Image + Floating Elements */}
                    <motion.div
                        initial={{ opacity: 0, x: 120 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative"
                    >
                        <motion.div
                            initial={{ scale: 0.8, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.4, duration: 1.2, type: "spring", stiffness: 80 }}
                            className="relative rounded-[3.5rem] overflow-hidden bg-white/20 backdrop-blur-sm"
                        >
                            <img
                                className="w-full h-full object-cover"
                                src={require("../../assets/images/hero-home.svg").default}
                                alt={t("hero.imageAlt")}
                            />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -20, 0], rotate: [0, 360] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-2xl"
                        >
                            <Sparkles className="w-10 h-10" fill="#975595" style={{ color: "#975595" }} />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                            className="absolute top-20 left-10 w-16 h-16 rounded-full bg-pink-200/60 backdrop-blur-sm"
                        />
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute bottom-32 right-20 w-12 h-12 rounded-full bg-purple-200/60 backdrop-blur-sm"
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}