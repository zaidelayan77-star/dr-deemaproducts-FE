import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function Language() {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        document.documentElement.lang = i18n.language || "en";
        document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    }, [i18n.language]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const changeLanguage = (e, lng) => {
        e.preventDefault();
        e.stopPropagation();
        i18n.changeLanguage(lng);
        setIsOpen(false);
    };

    const languages = [
        { code: "en", label: "English" },
        { code: "ar", label: "العربية" },
    ];

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white group"
            >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 p-[1.5px] shadow-sm">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                        <GlobeIcon className="w-4 h-4 text-blue-600" />
                    </div>
                </div>
                <span className="text-sm font-medium text-gray-700">
                    {i18n.language === "ar" ? "العربية" : "English"}
                </span>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 z-50">
                    <div className="flex flex-col gap-[5px] p-2">
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={(e) => changeLanguage(e, lang.code)}
                                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${i18n.language === lang.code
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-gray-700 hover:bg-gray-50"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <GlobeIcon className="w-5 h-5 text-blue-600" />
                                    <span>{lang.label}</span>
                                </div>
                                {i18n.language === lang.code && (
                                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

const GlobeIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V19a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
    </svg>
);