import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function ReviewsCarousel({
    reviews,
    loading,
    currentIndex,
    visibleSlides,
    onPrev,
    onNext,
    onGoTo,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
}) {
    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-[#975595]/30 border-t-[#602B4F] rounded-full"
                />
            </div>
        );
    }

    if (reviews.length === 0) {
        return (
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center text-gray-500 text-xl py-20"
            >
                No reviews yet. Be the first to share your experience!
            </motion.p>
        );
    }

    return (
        <div className="relative">
            <div
                className="overflow-hidden"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <motion.div
                    className="flex transition-transform duration-700 ease-out gap-6"
                    animate={{ x: `-${currentIndex * (100 / visibleSlides)}%` }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            className="flex-shrink-0 px-3"
                            style={{ width: `${100 / visibleSlides}%` }}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-purple-50 h-full">
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                                    style={{ background: "linear-gradient(to bottom right, #602B4F, #975595)" }}
                                >
                                    <span className="text-white text-4xl font-serif leading-none">"</span>
                                </div>

                                <div className="flex gap-1 mb-5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={24}
                                            fill={i < review.rating ? "#975595" : "#f3f4f6"}
                                            stroke={i < review.rating ? "#975595" : "#d1d5db"}
                                            strokeWidth={i < review.rating ? 0 : 1.5}
                                        />
                                    ))}
                                </div>

                                <p className="text-gray-700 mb-6 leading-relaxed italic text-base min-h-[80px]">
                                    "{review.comment || "Absolutely amazing product!"}"
                                </p>

                                <p className="text-sm text-gray-500">
                                    {new Date(review.created_at).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {reviews.length > visibleSlides && (
                <>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={onPrev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-2xl p-4 rounded-full hover:scale-110 transition-all z-10 hover:bg-gradient-to-r hover:from-[#602B4F] hover:to-[#975595] group"
                    >
                        <ChevronLeft size={28} className="text-[#602B4F] group-hover:text-white transition-colors" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={onNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-2xl p-4 rounded-full hover:scale-110 transition-all z-10 hover:bg-gradient-to-r hover:from-[#602B4F] hover:to-[#975595] group"
                    >
                        <ChevronRight size={28} className="text-[#602B4F] group-hover:text-white transition-colors" />
                    </motion.button>
                </>
            )}

            {reviews.length > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                    {reviews.map((_, index) => (
                        <motion.button
                            key={index}
                            onClick={() => onGoTo(index)}
                            className="transition-all rounded-full"
                            animate={{
                                scale: index === currentIndex ? 1.4 : 1,
                                backgroundColor: index === currentIndex ? "#975595" : "#d1d5db",
                            }}
                            whileHover={{ scale: 1.5 }}
                        >
                            <div className="w-3 h-3 rounded-full" />
                        </motion.button>
                    ))}
                </div>
            )}
        </div>
    );
}