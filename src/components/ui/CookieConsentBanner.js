import { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CookieConsentBanner = () => {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const alreadyAccepted = sessionStorage.getItem("cookieConsent");
        if (!alreadyAccepted) {
            setShowBanner(true);
        }
    }, []);

    const handleAccept = (type) => {
        sessionStorage.setItem("cookieConsent", type);
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <AnimatePresence>
            {showBanner && (
                <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 150, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed inset-x-0 bottom-0 z-50"
                >
                    <div>
                        <motion.div
                            initial={{ scale: 0.98 }}
                            animate={{ scale: 1 }}
                            className="bg-white/95 backdrop-blur-xl shadow-2xl border border-purple-100/50 overflow-hidden"
                        >
                            {/* Gradient Accent Bar */}
                            <div className="h-1 bg-gradient-to-r from-[#602B4F] via-[#975595] to-[#d4a574]" />

                            <div className="p-6 md:p-8">
                                <div className="flex items-start justify-between gap-6">
                                    {/* Icon + Content */}
                                    <div className="flex gap-5 flex-1">
                                        <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#602B4F] to-[#975595] flex items-center justify-center shadow-xl">
                                            <Cookie className="w-7 h-7 text-white" />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                                                Cookie Preferences
                                            </h3>
                                            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-5">
                                                We use cookies to enhance your browsing experience, deliver
                                                personalized content, and analyze site traffic. Choose your
                                                preferences below or accept all to continue.
                                            </p>

                                            {/* Buttons */}
                                            <div className="flex flex-wrap gap-4">
                                                <button
                                                    onClick={() => handleAccept("all")}
                                                    className="px-7 py-3.5 bg-gradient-to-r from-[#602B4F] to-[#975595] text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-lg"
                                                >
                                                    Accept All
                                                </button>

                                                <button
                                                    onClick={() => handleAccept("necessary")}
                                                    className="px-7 py-3.5 bg-gray-100 text-gray-800 font-bold rounded-xl hover:bg-gray-200 hover:shadow-md transition-all duration-300"
                                                >
                                                    Necessary Only
                                                </button>

                                                <button
                                                    onClick={() => handleAccept("decline")}
                                                    className="px-7 py-3.5 text-gray-600 font-bold hover:text-[#602B4F] transition-all duration-300 underline underline-offset-4"
                                                >
                                                    Decline
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Close Button */}
                                    <button
                                        onClick={() => setShowBanner(false)}
                                        className="flex-shrink-0 w-10 h-10 rounded-full hover:bg-purple-50 flex items-center justify-center transition-all duration-300 text-gray-500 hover:text-[#602B4F]"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CookieConsentBanner;