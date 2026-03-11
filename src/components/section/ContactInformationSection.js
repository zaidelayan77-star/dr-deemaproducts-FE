import React from "react";
import { Mail, Phone, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function ContactInformationSection() {
  const { t } = useTranslation();

  const info = [
    { 
      icon: Mail, 
      title: t("contact.info.email.title"), 
      lines: ["info@dr-deemaproducts.com", "support@drdeema.com"] 
    },
    { 
      icon: Phone, 
      title: t("contact.info.phone.title"), 
      lines: ["+962 7 9853 5477 "] 
    },
    { 
      icon: Clock, 
      title: t("contact.info.hours.title"), 
      lines: [
        t("contact.info.hours.weekdays"),
        t("contact.info.hours.saturday"),
        t("contact.info.hours.sunday")
      ] 
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-bold mb-3 bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
      >
        {t("contact.info.title")}
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ delay: 0.2 }} 
        className="text-gray-600 mb-8"
      >
        {t("contact.info.subtitle")}
      </motion.p>

      <div className="space-y-6">
        {info.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: idx * 0.15, duration: 0.6 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 flex gap-4 border border-purple-100 hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-[#602B4F] to-[#975595] rounded-xl shadow-md">
              <item.icon className="text-white" size={26} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
              {item.lines.map((line, i) => (
                <p key={i} className="text-gray-600 text-sm leading-relaxed">{line}</p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}