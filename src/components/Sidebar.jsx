// components/Sidebar.jsx
import React, { useState } from 'react';
import logo from '../assets/logo/Axi_logo.png';
import { 
 LayoutDashboard,
  Users,
  Store,
  Boxes,
  FileText,
  ShoppingCart,
  Megaphone,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  Sun,
  Moon,
  User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ children, activeItem = 'dashboard' }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard , path: '/dashboard' },
    { id: 'users', label: 'Utilisateurs', icon: Users , path: '/users' },
    { id: 'categories-stands', label: 'Catégorie Stands', icon: Boxes , path: '/categories-stands' },
    { id: 'stands', label: 'Stands', icon: Store , path: '/stands' },
    { id: 'publications', label: 'Publications', icon: FileText , path: '/publications' },
    { id: 'orders', label: 'Commandes', icon: ShoppingCart , path: '/orders' },
    { id: 'ads', label: 'Publicité & Ads', icon: Megaphone , path: '/ads' },
    { id: 'stats', label: 'Statistiques', icon: BarChart3 , path: '/stats' },
    { id: 'settings', label: 'Paramètres', icon: Settings , path: '/settings' },
  ];

  return (
     <div className="flex h-screen overflow-hidden bg-white ">

      {/* Sidebar */}
    <div 
      className={`bg-white h-screen flex flex-col border-r border-gray-200 transition-all duration-200 relative
        ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
    

      {/* Logo */}
      <div className={`py-2 border-b border-gray-200 flex justify-between items-center transition-all ${isCollapsed ? 'px-4' : 'px-4'}`}>
        <img 
          src={logo} 
          alt="Axi" 
          className={`transition-all ${isCollapsed ? 'h-12' : 'h-12'}`}
        />
          {/* Bouton Toggle en haut à droite */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="  top-6 bg-white border border-gray-300 rounded-full p-1.5 shadow-md hover:bg-gray-50 z-10"
        aria-label={isCollapsed ? 'Ouvrir la sidebar' : 'Fermer la sidebar'}
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
      </div>

      {/* Menu Items */}
     <nav className="flex-1 p-4 space-y-1 overflow-y-auto overflow-x-hidden">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              title={isCollapsed ? item.label : ''}
              className={`w-full flex font-medium items-center gap-3 rounded-lg text-left transition-all
                ${isCollapsed ? 'px-3 py-3 justify-center' : 'px-4 py-3'}
                ${isActive 
                  ? 'bg-menu-gradient-horizontal text-white font-semibold' 
                  : 'text-black hover:bg-gray-100'
                }`}
            >
              <Icon size={20} className="flex-shrink-0" />
             <span 
                className={`text-sm whitespace-nowrap transition-all duration-200
                  ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Help Section */}
      {!isCollapsed && (
        <div className="p-4">
          <div className="bg-gray-100 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle size={20} className="text-gray-600" />
              <h4 className="font-semibold text-sm">Besoin d'aide ?</h4>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Consultez notre documentation
            </p>
            <button className="w-full bg-menu-gradient-horizontal text-white text-xs py-2 rounded-lg hover:opacity-90 transition-opacity">
              Obtenir de l'aide
            </button>
          </div>
        </div>
      )}

      {/* Help Section - Version réduite */}
      {isCollapsed && (
        <div className="p-4">
          <button 
            title="Besoin d'aide ?"
            className="w-full flex justify-center items-center bg-gray-100 rounded-lg p-3 hover:bg-gray-200 transition-colors"
          >
            <HelpCircle size={20} className="text-gray-600" />
          </button>
        </div>
      )}
    </div>


    {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3  ">
          <div className="flex items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 max-w-xl ">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Rechercher des utilisateurs, des stands, des commandes..."
                  className="w-full pl-10 pr-4 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4 ml-6">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title={isDarkMode ? 'Mode clair' : 'Mode sombre'}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Profile */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="text-right">
                  <p className="text-sm font-semibold">Administrateur</p>
                  <p className="text-xs text-gray-500">admin@axi.com</p>
                </div>
                <button className="w-10 h-10 bg-gradient-to-r from-black to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                 <User size={20} />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
    </div>
    </div>
  );
}