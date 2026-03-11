import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Sparkles, Heart, Leaf, Package, Flower, Droplets, Sun, Moon, Star,
  Gem, Palette, Wind, Zap, Feather, Cloud, Flame, Snowflake,
  HeartHandshake, Smile, Crown
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { Link } from "react-router-dom";
const categoryIcons = [
  Sparkles, Heart, Leaf, Package, Flower, Droplets, Sun, Moon, Star, Gem,
  Palette, Wind, Zap, Feather, Cloud, Flame, Snowflake, HeartHandshake, Smile, Crown
];

export default function ShopByCategory() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("https://api.dr-deemaproducts.com/api/main-categories");
        if (response.data.status) {
          const fetchedCats = response.data.data.map((cat, index) => ({
            ...cat,
            Icon: categoryIcons[index % categoryIcons.length],
            displayName: isArabic ? cat.name_ar : cat.name_en.charAt(0).toUpperCase() + cat.name_en.slice(1)
          }));
          setCategories(fetchedCats);
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, [isArabic]); 

  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-pink-50 via-white to-purple-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 space-y-4"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
          >
            {t("shopByCategory.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg"
          >
            {t("shopByCategory.description")}
          </motion.p>
        </motion.div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-32">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-8 border-[#975595]/20 border-t-[#602B4F] rounded-full"
            />
          </div>
        ) : categories.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 py-20 text-2xl font-light"
          >
            {t("shopByCategory.noCategories")}
          </motion.p>
        ) : (
          /* Categories Grid */
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((category, index) => {
              const Icon = category.Icon;

              return (
                <Link
                to={`/products/category/${category.id}`}
                  key={category.id}
                  variants={{
                    hidden: { opacity: 0, y: 80 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{
                    y: -20,
                    transition: { duration: 0.4, type: "spring", stiffness: 300 }
                  }}
                  className="group relative bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl border border-purple-100 hover:border-transparent cursor-pointer overflow-hidden"
                >
                  {/* Background Glow Effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20"
                    style={{
                      background: "radial-gradient(circle at center, #975595, transparent 70%)"
                    }}
                    transition={{ duration: 0.6 }}
                  />

                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.7 }}
                    className="w-24 h-24 rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-2xl"
                    style={{
                      background: "linear-gradient(135deg, #602B4F, #975595)"
                    }}
                  >
                    <Icon className="w-12 h-12 text-white" strokeWidth={2.5} />
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    className="text-2xl font-bold text-center text-gray-800"
                    whileHover={{
                      backgroundImage: "linear-gradient(to right, #602B4F, #975595)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent"
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {category.displayName}
                  </motion.h3>

                  {/* Explore Text */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="mt-8 text-center"
                  >
                    <motion.span
                      className="text-sm font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
                    >
                      {t("shopByCategory.explore")} →
                    </motion.span>
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}