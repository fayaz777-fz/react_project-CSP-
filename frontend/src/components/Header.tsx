import React, { useState } from 'react';
import { Menu, X, User, FileText } from 'lucide-react';

interface HeaderProps {
  onSectionClick: (section: string) => void;
  userName?: string | null;
  onLogout?: () => void;
  onSignupClick?: () => void;
}

function Header({ onSectionClick, userName, onLogout, onSignupClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'About', key: 'about' },
    { name: 'Service', key: 'service' },
    { name: 'Feedback', key: 'feedback' },
    { name: 'Contact', key: 'contact' }
  ];

  const userMenuItems = [
    { name: 'Profile', key: 'profile', icon: User },
    { name: 'Challans', key: 'challans', icon: FileText }
  ];

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 shadow-2xl backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Hamburger Menu Icon */}
          <div className="relative">
            <button
              className="mr-3 text-white p-2 rounded-lg hover:bg-white/10 md:hidden"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
            
            {/* User Menu Dropdown */}
            {isUserMenuOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                {userMenuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        onSectionClick(item.key);
                        setIsUserMenuOpen(false);
                      }}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {item.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="shadow-lg overflow-hidden rounded-l-full border-2 border-yellow-300">
              <img
                src="https://i.pinimg.com/originals/e4/c7/64/e4c7647a9ed62b678cf25a06a5f06f0a.jpg"
                alt="Transport & Publicity Logo"
                loading="lazy"
                decoding="async"
                className="h-14 w-20 object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                TRANSPORT <span className="text-yellow-300">&</span> PUBLICITY
              </h1>
              <p className="text-blue-200 text-sm hidden md:block">
                Your Complete Transport Solution
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex space-x-6">
              {navigationItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => onSectionClick(item.key)}
                  className="text-white hover:text-yellow-300 font-medium transition-all duration-300 hover:scale-105 px-4 py-2 rounded-lg hover:bg-white/10"
                >
                  {item.name}
                </button>
              ))}
            </nav>
            <div className="ml-4 flex items-center space-x-3">
              {userName ? (
                <div className="flex items-center space-x-3">
                  <span className="text-white font-semibold bg-white/10 px-3 py-1 rounded-full">
                    {userName}
                  </span>
                  <button
                    onClick={onLogout}
                    className="bg-yellow-400 text-blue-900 font-bold px-3 py-1 rounded-lg hover:bg-yellow-300 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={onSignupClick}
                  className="bg-yellow-400 text-blue-900 font-bold px-4 py-2 rounded-lg hover:bg-yellow-300 transition-colors"
                >
                  Sign Up
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-blue-700 mt-4 pt-4">
            <nav className="flex flex-col space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onSectionClick(item.key);
                    setIsMenuOpen(false);
                  }}
                  className="text-white hover:text-yellow-300 font-medium text-left px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  {item.name}
                </button>
              ))}
              {/* User Menu Items for Mobile */}
              {userName && (
                <>
                  <div className="border-t border-blue-700 my-2"></div>
                  {userMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.key}
                        onClick={() => {
                          onSectionClick(item.key);
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center text-white hover:text-yellow-300 font-medium text-left px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {item.name}
                      </button>
                    );
                  })}
                </>
              )}
            </nav>
            <div className="mt-3 flex items-center justify-between px-1">
              {userName ? (
                <div className="flex items-center w-full justify-between space-x-2">
                  <span className="text-white font-semibold bg-white/10 px-3 py-1 rounded-full">
                    {userName}
                  </span>
                  <button
                    onClick={() => { onLogout && onLogout(); setIsMenuOpen(false); }}
                    className="bg-yellow-400 text-blue-900 font-bold px-3 py-1 rounded-lg hover:bg-yellow-300 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { onSignupClick && onSignupClick(); setIsMenuOpen(false); }}
                  className="w-full bg-yellow-400 text-blue-900 font-bold px-4 py-2 rounded-lg hover:bg-yellow-300 transition-colors"
                >
                  Sign Up
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;