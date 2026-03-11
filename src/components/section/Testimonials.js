import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Heart, Star } from "lucide-react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import ReviewsCarousel from "./ReviewsCarousel";
import ReviewModal from "./ReviewModal";
import { useTranslation } from "react-i18next";

export default function Testimonials() {
    const { t } = useTranslation();

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedRating, setSelectedRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [visibleSlides, setVisibleSlides] = useState(1);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);

    const autoPlayRef = useRef(null);
    const API_URL = "https://api.dr-deemaproducts.com/api/reviews";

    // جلب التقييمات
    const fetchReviews = async () => {
        try {
            const { data } = await axios.get(API_URL);
            if (data.status) {
                const approved = data.data
                    .filter((rev) => rev.approved === 1 || rev.approved === true)
                    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
                setReviews(approved);
            }
        } catch (err) {
            console.error("Failed to fetch reviews:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    // Responsive: عدد الكروت حسب حجم الشاشة
    useEffect(() => {
        const updateSlides = () => {
            if (window.innerWidth >= 1280) setVisibleSlides(3);
            else if (window.innerWidth >= 768) setVisibleSlides(2);
            else setVisibleSlides(1);
        };
        updateSlides();
        window.addEventListener("resize", updateSlides);
        return () => window.removeEventListener("resize", updateSlides);
    }, []);

    // Auto Play للكاروسيل
    useEffect(() => {
        if (isAutoPlaying && reviews.length > 0) {
            autoPlayRef.current = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % reviews.length);
            }, 5000);
        }
        return () => clearInterval(autoPlayRef.current);
    }, [isAutoPlaying, reviews.length]);

    // إرسال التقييم
    const handleSubmitRating = async () => {
        if (selectedRating === 0) return;

        setSubmitting(true);
        try {
            await axios.post(API_URL, {
                rating: selectedRating,
                comment: comment.trim() || null,
            });

            await Swal.fire({
                icon: "success",
                title: t("testimonials.success.title"),
                html: t("testimonials.success.message"),
                confirmButtonText: t("testimonials.success.button"),
                confirmButtonColor: "#975595",
                background: "#fff",
                backdrop: "rgba(96, 43, 79, 0.8)",
            });

            setIsOpen(false);
            setSelectedRating(0);
            setHoveredRating(0);
            setComment("");
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: t("testimonials.error.title"),
                text: t("testimonials.error.message"),
                confirmButtonColor: "#e11d48",
            });
        } finally {
            setSubmitting(false);
        }
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    return (
        <>
            {/* Testimonials Section */}
            <section
                className="py-20 px-4 relative overflow-hidden"
                style={{ background: "linear-gradient(to bottom, #fdf2f8, #fae8ff, #fdf2f8)" }}
            >
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6 shadow-md"
                            style={{ background: "linear-gradient(to right, #fce7f3, #f3e8ff)" }}
                        >
                            <Heart size={22} fill="#975595" stroke="none" />
                            <span className="font-bold text-lg bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent">
                                {t("testimonials.badge")}
                            </span>
                        </motion.div>

                        {/* Title */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#602B4F] to-[#975595] bg-clip-text text-transparent"
                        >
                            {t("testimonials.title")}
                        </motion.h2>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-600 max-w-2xl mx-auto text-lg"
                        >
                            {t("testimonials.subtitle")}
                        </motion.p>
                    </motion.div>

                    {/* Reviews Carousel */}
                    <ReviewsCarousel
                        reviews={reviews}
                        loading={loading}
                        currentIndex={currentIndex}
                        visibleSlides={visibleSlides}
                        onPrev={prevSlide}
                        onNext={nextSlide}
                        onGoTo={(i) => {
                            setCurrentIndex(i);
                            setIsAutoPlaying(false);
                            setTimeout(() => setIsAutoPlaying(true), 10000);
                        }}
                        onTouchStart={(e) => setTouchStart(e.targetTouches[0].clientX)}
                        onTouchMove={(e) => setTouchEnd(e.targetTouches[0].clientX)}
                        onTouchEnd={() => {
                            if (touchStart - touchEnd > 75) nextSlide();
                            if (touchStart - touchEnd < -75) prevSlide();
                        }}
                    />

                    {/* Rate Us Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mt-20"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, y: -6 }}
                            onClick={() => setIsOpen(true)}
                            className="inline-flex items-center gap-4 px-12 py-6 rounded-full font-bold text-white text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300"
                            style={{ background: "linear-gradient(135deg, #602B4F, #975595)" }}
                        >
                            <Star size={30} fill="white" stroke="none" />
                            {t("testimonials.rateButton")}
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* Review Modal */}
            <ReviewModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                selectedRating={selectedRating}
                setSelectedRating={setSelectedRating}
                hoveredRating={hoveredRating}
                setHoveredRating={setHoveredRating}
                comment={comment}
                setComment={setComment}
                submitting={submitting}
                onSubmit={handleSubmitRating}
            />
        </>
    );
}