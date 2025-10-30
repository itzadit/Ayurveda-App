import React from 'react';
import { Home, Brain, Sparkles, User } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'assessment', label: 'Assessment', icon: Brain },
    { id: 'dosha', label: 'Your Dosha', icon: Sparkles },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-amber-900/90 backdrop-blur-sm rounded-3xl px-8 py-4 shadow-2xl border-2 border-amber-800/30 z-50">
      <div className="flex items-center space-x-6">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-2xl transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-amber-600 text-amber-50 shadow-lg scale-110 -translate-y-1'
                  : 'text-amber-200 hover:text-amber-100 hover:bg-amber-800/50'
              }`}
            >
              <IconComponent size={22} className="mb-1" />
              <span className="text-xs font-semibold tracking-wide">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;