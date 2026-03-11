import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, Link } from "react-router-dom";
import Language from "../ui/Language";
import Cart from "../ui/Cart";

export default function Header() {
  const { t } = useTranslation();
  const [isMenuActive, setIsMenuActive] = useState(false);

  const toggleMenu = () => setIsMenuActive(prev => !prev);
  const closeMenu = () => setIsMenuActive(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/categories", label: "Categories" },
    { to: "/products", label: "Products" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header
      id="header"
      className="relative flex flex-col shadow-[0px_0px_10px_#00000021] z-10 transition-all duration-300 bg-white"
    >
      <div className="container mx-auto px-4 py-5 flex items-center justify-between">
        <Link to="/" onClick={closeMenu}>
          <img
            className="w-[115px] h-[60px]"
            src={require("../../assets/logo/logo.svg").default}
            alt="Logo"
          />
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `px-3 py-2 font-bold capitalize transition duration-300 ${isActive ? "text-[#602B4F]" : "text-black hover:text-[#602B4F]"
                    }`
                  }
                  onClick={closeMenu}
                >
                  {t(label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Language />
          <Cart />

          <button
              className={`menu ${isMenuActive ? "active" : ""}`}
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
        </div>
      </div>

      {isMenuActive && (
        <nav className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg">
          <ul className="flex flex-col py-6">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `block px-8 py-4 text-lg font-bold capitalize transition ${isActive
                      ? "text-[#602B4F] bg-[#602B4F0A]"
                      : "text-black hover:text-[#602B4F] hover:bg-gray-50"
                    }`
                  }
                  onClick={closeMenu}
                >
                  {t(label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}