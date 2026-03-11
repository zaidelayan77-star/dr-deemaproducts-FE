import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axios from "axios";
import { Heart, Sparkles, Droplet, Leaf, Package, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

const defaultImages = {
  body: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop",
  face: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=600&fit=crop",
  hair: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&h=600&fit=crop",
  serum: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=600&fit=crop",
  oils: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop",
  electronics: "https://images.unsplash.com/photo-1517077304055-6e89ab6b09da?w=800&h=600&fit=crop",
  default: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
};

export default function Category() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://api.dr-deemaproducts.com/api/main-categories");
        if (res.data.status && res.data.data) {
          const fetchedCategories = await Promise.all(
            res.data.data.map(async (cat) => {
              let productsCount = 0;
              try {
                const prodRes = await axios.get(
                  `https://api.dr-deemaproducts.com/api/products?main_category_id=${cat.id}`
                );
                productsCount = prodRes.data.data?.length || 0;
              } catch (err) {
                productsCount = 0;
              }

              const nameKey = cat.name_en?.toLowerCase().replace(/\s+/g, "") || "default";

              return {
                id: cat.id,
                name_en: cat.name_en || "Unnamed",
                name_ar: cat.name_ar || "بدون اسم",
                description: t(`categories.${nameKey}`, { defaultValue: t("categories.default_desc") }),
                productsCount,
                icon: getIcon(nameKey),
                image: cat.image
                  ? `https://api.dr-deemaproducts.com/storage/app/public/${cat.image}`
                  : defaultImages[nameKey] || defaultImages.default,
              };
            })
          );

          setCategories(fetchedCategories);
        }
      } catch (err) {
        console.error("Failed to load categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [t]);

  const getIcon = (name) => {
    const map = {
      body: Heart,
      face: Sparkles,
      hair: Leaf,
      serum: Droplet,
      oils: Droplet,
      electronics: Zap,
    };
    return map[name] || Package;
  };

  if (loading) {
    return (
      <div className="py-32 text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-8 border-[#975595] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ backgroundColor: '#fce7f3', color: '#975595' }}>
            <Package size={18} />
            <span className="font-medium">{t("categories.explore")}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#975595' }}>
            {t("categories.title")}
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t("categories.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: category.id * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
              >
                {/* الرابط الصحيح: /products/category/:id */}
                <Link to={`/products/category/${category.id}`} className="block h-full">
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={category.image}
                      alt={isArabic ? category.name_ar : category.name_en}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-3xl font-bold mb-2">
                        {isArabic ? category.name_ar : category.name_en}
                      </h3>
                    </div>
                  </div>

                  <div className="p-8 bg-white">
                    <button className="mt-6 w-full py-4 rounded-full font-bold text-white shadow-xl hover:shadow-2xl transition-all"
                      style={{ background: 'linear-gradient(to right, #602B4F, #975595)' }}>
                      {t("categories.viewCollection")}
                    </button>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}