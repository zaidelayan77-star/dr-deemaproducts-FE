import React, { useState } from "react";
import { User, Mail, Phone, MessageSquare, Send } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function ContactUsForm() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.full_name || !formData.email || !formData.phone_number || !formData.message) {
      Swal.fire({
        icon: "warning",
        title: t("contact.form.alerts.missing.title"),
        text: t("contact.form.alerts.missing.text"),
        confirmButtonColor: "#975595"
      });
      return;
    }

    setLoading(true);
    try {
      await axios.post("https://api.dr-deemaproducts.com/api/contacts", formData, {
        headers: { "Content-Type": "application/json" }
      });

      Swal.fire({
        icon: "success",
        title: t("contact.form.alerts.success.title"),
        text: t("contact.form.alerts.success.text"),
        confirmButtonColor: "#602B4F",
        timer: 6000,
        timerProgressBar: true
      });

      setFormData({ full_name: "", email: "", phone_number: "", message: "" });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: t("contact.form.alerts.error.title"),
        text: error.response?.data?.message || t("contact.form.alerts.error.text"),
        confirmButtonColor: "#975595"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10"
    >
      <motion.h1
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl font-bold mb-3 bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
      >
        {t("contact.form.title")}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-600 mb-8"
      >
        {t("contact.form.subtitle")}
      </motion.p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {[
          { name: "full_name", icon: User, placeholder: t("contact.form.placeholders.name") },
          { name: "email", icon: Mail, placeholder: t("contact.form.placeholders.email") },
          { name: "phone_number", icon: Phone, placeholder: t("contact.form.placeholders.phone") }
        ].map((field, i) => (
          <motion.div
            key={field.name}
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.15 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.name === "full_name" ? t("contact.form.labels.name") :
               field.name === "email" ? t("contact.form.labels.email") :
               t("contact.form.labels.phone")}
            </label>
            <div className="relative">
              <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 text-[#975595]" size={20} />
              <input
                type={field.name === "email" ? "email" : field.name === "phone_number" ? "tel" : "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-[#975595]/30 focus:border-[#975595] transition-all"
              />
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("contact.form.labels.message")}
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-5 text-[#975595]" size={20} />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t("contact.form.placeholders.message")}
              rows="5"
              required
              className="w-full pl-12 pr-4 pt-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-[#975595]/30 focus:border-[#975595] resize-none transition-all"
            />
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#602B4F] via-[#7d3780] to-[#975595] hover:from-[#501040] hover:to-[#803d7e] text-white font-bold py-4 rounded-full flex items-center justify-center gap-3 shadow-xl disabled:opacity-70 transition-all"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              {t("contact.form.button.sending")}
            </>
          ) : (
            <>
              <Send size={22} />
              {t("contact.form.button.send")}
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}