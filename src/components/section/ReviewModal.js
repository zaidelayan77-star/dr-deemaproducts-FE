import { motion, AnimatePresence } from "framer-motion";
import { Star, X } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ReviewModal({
  isOpen,
  onClose,
  selectedRating,
  setSelectedRating,
  hoveredRating,
  setHoveredRating,
  comment,
  setComment,
  submitting,
  onSubmit,
}) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">
                {t("reviewModal.title")}
              </h3>
              <button onClick={onClose} disabled={submitting}>
                <X size={28} className="text-gray-400 hover:text-gray-700 transition-colors" />
              </button>
            </div>

            <div className="text-center mb-8">
              <p className="text-gray-600 mb-6 text-lg">
                {t("reviewModal.question")}
              </p>
              <div className="flex justify-center gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    whileHover={{ scale: 1.2 }}
                    disabled={submitting}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setSelectedRating(star)}
                  >
                    <Star
                      size={48}
                      className="transition-all duration-200"
                      fill={star <= (hoveredRating || selectedRating) ? "#975595" : "transparent"}
                      stroke="#975595"
                      strokeWidth={2.5}
                    />
                  </motion.button>
                ))}
              </div>
              <p className="mt-4 text-lg font-medium text-[#602B4F]">
                {selectedRating > 0
                  ? t("reviewModal.stars", { count: selectedRating })
                  : t("reviewModal.tapToRate")}
              </p>
            </div>

            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t("reviewModal.placeholder")}
              disabled={submitting}
              className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#975595] focus:outline-none focus:ring-4 focus:ring-[#975595]/20 mb-6 resize-none transition-all"
            />

            <motion.button
              whileHover={{ scale: selectedRating > 0 ? 1.03 : 1 }}
              onClick={onSubmit}
              disabled={submitting || selectedRating === 0}
              className="w-full py-5 rounded-full font-bold text-white text-lg flex items-center justify-center gap-3 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background:
                  submitting || selectedRating === 0
                    ? "#cccccc"
                    : "linear-gradient(to right, #602B4F, #975595)",
              }}
            >
              {submitting ? (
                <>
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  {t("reviewModal.submitting")}
                </>
              ) : (
                t("reviewModal.submitButton")
              )}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}