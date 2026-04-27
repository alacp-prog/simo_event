import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './component/sidebar';
import { Menu } from 'lucide-react';
import logo from '../../assets/ltaxiwhite.jpg';

const PrivateLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-100 transform transition-transform duration-300 ease-in-out
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:block`}
      >
        <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col w-full overflow-y-auto">
        {/* Topbar mobile */}
        <div className="md:hidden p-4 flex justify-between items-center shadow-md bg-white z-10">
          {/* Bouton menu à gauche */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-gray-700 focus:outline-none"
            aria-label="Ouvrir le menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo centré */}
          <img
            src={logo}
            alt="Logo Taxi 819"
            className="h-8 w-8 object-cover rounded-full"
          />

          {/* Texte Admin à droite */}
          <span className="text-sm font-semibold text-gray-800">Admin</span>
        </div>

        {/* Contenu routé */}
        <div className="flex-1 p-4 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PrivateLayout;
