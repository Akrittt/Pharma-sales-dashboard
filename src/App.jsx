import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import UploadPage from './components/UploadPage';
import { Button } from './components/ui/Button';
import { Menu } from 'lucide-react';
import { apiService } from './services/api';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleUpload = (file) => {
    if (!file) return;
    try {
        const result = apiService.uploadFile(file);
        console.log('Upload result:', result);
    } catch (error) {
        console.error('Upload error:', error);
    }
    
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <LandingPage onGoToDashboard={() => setActiveTab('dashboard')} />;
      case 'dashboard':
        return <Dashboard />;
      case 'upload':
        return <UploadPage onUpload={handleUpload} />;
      default:
        return <LandingPage onGoToDashboard={() => setActiveTab('dashboard')} />;
    }
  };

  if (activeTab === 'home') {
    return renderContent();
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="lg:hidden bg-white shadow-sm px-4 py-2">
          <Button
            variant="ghost"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
        
        {/* Main content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          <div className="container mx-auto px-6 py-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}