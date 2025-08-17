import React from 'react';
import { Button } from './ui/Button';
import { Home, BarChart3, FileSpreadsheet, X } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'upload', label: 'Upload Data', icon: FileSpreadsheet },
  ];

  const sidebarClass = `fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform ${
    isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
  } transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0`;

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <div className={sidebarClass}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700">
          <h1 className="text-xl font-bold">Pharma Insights</h1>
          <Button
            variant="ghost"
            className="lg:hidden text-white hover:bg-gray-800"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="mt-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center px-4 py-3 text-left hover:bg-gray-800 transition-colors ${
                  activeTab === item.id ? 'bg-gray-800 border-r-2 border-blue-500' : ''
                }`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;