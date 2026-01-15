
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, cartCount, searchQuery, setSearchQuery }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => setView('home')}
          >
            <div className="bg-gradient-to-br from-cyan-400 to-blue-600 p-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform">
              <i className="fas fa-microchip text-white text-2xl"></i>
            </div>
            <span className="ml-3 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
              IT Shop
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="ค้นหาสินค้าไอที..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full focus:ring-2 focus:ring-blue-400 transition-all outline-none"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentView !== 'shop') setView('shop');
                }}
              />
              <i className="fas fa-search absolute left-3 top-3 text-slate-400"></i>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setView('shop')}
              className={`hover:text-blue-600 font-medium transition-colors ${currentView === 'shop' ? 'text-blue-600' : 'text-slate-600'}`}
            >
              สินค้า
            </button>
            <button 
              onClick={() => setView('contact')}
              className={`hover:text-blue-600 font-medium transition-colors ${currentView === 'contact' ? 'text-blue-600' : 'text-slate-600'}`}
            >
              ติดต่อเรา
            </button>
            
            {/* Cart Icon */}
            <button 
              onClick={() => setView('cart')}
              className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors"
            >
              <i className="fas fa-shopping-cart text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
