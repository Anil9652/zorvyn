import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Role } from '../types';
import { LogOut, LayoutDashboard, BarChart3, Users, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: <LayoutDashboard size={20} />,
      roles: [Role.ANALYST, Role.ADMIN],
    },
    {
      label: 'Records',
      path: '/records',
      icon: <BarChart3 size={20} />,
      roles: [Role.VIEWER, Role.ANALYST, Role.ADMIN],
    },
    {
      label: 'Users',
      path: '/users',
      icon: <Users size={20} />,
      roles: [Role.ADMIN],
    },
    {
      label: 'Profile',
      path: '/profile',
      icon: <User size={20} />,
      roles: [Role.VIEWER, Role.ANALYST, Role.ADMIN],
    },
  ];

  const visibleLinks = navLinks.filter(link => user && link.roles.includes(user.role as Role));

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static w-64 h-screen bg-gray-900 text-white flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-blue-400">Zorvyn Finance</h1>
        </div>

        <nav className="flex-1 overflow-auto p-6 space-y-2">
          {visibleLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
