import React, { useState } from "react";
import {
  LayoutDashboard,
  Contact,
  ListTodo,
  UsersRound,
  ChevronDown,
  CarFront,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../../../assets/ltaxiwhite.jpg";
import clsx from "clsx";

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(true);

  const location = useLocation();

  const closeMenuOnMobile = () => {
    if (window.innerWidth < 768) setIsMenuOpen(false);
  };

  const user = {
    role: "admin",
    name: "Admin",
    email: "admin@email.com",
  };

  const roleBasedNavItems = {
    admin: [],
    rbr: [
      {
        to: "/rbr/leaders",
        icon: <UsersRound size={20} />,
        label: "Équipes",
      },
    ],
  };

  const navItems = roleBasedNavItems[user.role] || [];

  return (
    <div
      className={clsx(
        "bg-white text-blue-900 p-4 shadow-xl flex flex-col justify-between z-50",
        "h-full w-64 rounded-r-3xl border-r border-blue-300",
        "overflow-y-auto",
        isMenuOpen ? "block" : "hidden",
        "md:static md:block",
        isMenuOpen ? "fixed top-0 right-0 h-screen" : ""
      )}
      style={{ minHeight: "100vh" }}
      dir="ltr"
    >
      <button
        className="md:hidden absolute top-4 left-4 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-800 transition"
        onClick={() => setIsMenuOpen(false)}
        aria-label="Fermer le menu"
      >
        ✕
      </button>

      <div className="flex flex-col items-center gap-2 mb-6">
        <img
          src={logo}
          alt="Logo"
          className="h-24 w-24 mb-1 shadow-md bg-white"
          style={{ objectFit: "cover" }}
        />
        <span className="text-sm text-blue-700 italic">Bienvenue 👋</span>
        <div className="mt-1 px-4 py-1.5 text-sm bg-gradient-to-r from-blue-800 to-blue-500 text-white rounded-xl font-semibold shadow flex items-center justify-center">
          <Contact className="inline-block mr-1" size={18} />
          Profil Admin
        </div>
      </div>

      <nav className="flex flex-col gap-2 items-start w-full">
        <Link
          to="/dashboard"
          onClick={closeMenuOnMobile}
          className={clsx(
            "flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium transition",
            location.pathname.startsWith("/dashboard")
              ? "bg-blue-100 text-blue-900 shadow"
              : "hover:bg-blue-100 hover:text-blue-800"
          )}
        >
          <LayoutDashboard size={20} />
          <span>Tableau de bord</span>
        </Link>

        <div className="w-full">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center w-full justify-between bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-xl px-3 py-2 text-sm font-medium transition"
          >
            <div className="flex items-center gap-2">
              <ListTodo size={20} />
              <span>Liste</span>
            </div>
            <ChevronDown
              className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
              size={18}
            />
          </button>
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0 }}
            animate={{ height: isDropdownOpen ? "auto" : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="rounded-xl w-full mt-1 p-2 flex flex-col gap-1 bg-blue-50">
              <Link
                to="/drivers"
                onClick={closeMenuOnMobile}
                className={clsx(
                  "flex items-center gap-2 w-full px-3 py-1.5 rounded-lg text-sm font-medium transition",
                  location.pathname.startsWith("/drivers")
                    ? "bg-blue-200 text-blue-900"
                    : "hover:bg-blue-100 hover:text-blue-800"
                )}
              >
                <CarFront size={18} />
                <span>Drivers</span>
              </Link>
              <Link
                to="/clients"
                onClick={closeMenuOnMobile}
                className={clsx(
                  "flex items-center gap-2 w-full px-3 py-1.5 rounded-lg text-sm font-medium transition",
                  location.pathname.startsWith("/clients")
                    ? "bg-blue-200 text-blue-900"
                    : "hover:bg-blue-100 hover:text-blue-800"
                )}
              >
                <UsersRound size={18} />
                <span>Clients</span>
              </Link>
              <Link
                to="/commandes"
                onClick={closeMenuOnMobile}
                className={clsx(
                  "flex items-center gap-2 w-full px-3 py-1.5 rounded-lg text-sm font-medium transition",
                  location.pathname.startsWith("/commandes")
                    ? "bg-blue-200 text-blue-900"
                    : "hover:bg-blue-100 hover:text-blue-800"
                )}
              >
                <ListTodo size={18} />
                <span>Commandes</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {navItems.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            onClick={closeMenuOnMobile}
            className={clsx(
              "flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium transition",
              location.pathname.startsWith(item.to)
                ? "bg-blue-200 text-blue-900"
                : "hover:bg-blue-100 hover:text-blue-800"
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="h-4" />

      <button
        className="w-full mt-2 px-3 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-xl text-sm font-semibold shadow hover:from-red-600 hover:to-red-800 transition"
        onClick={() => {
          closeMenuOnMobile();
          window.location.href = "/";
        }}
      >
        Déconnexion
      </button>
    </div>
  );
};

export default Sidebar;
