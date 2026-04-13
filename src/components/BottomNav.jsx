import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Calendar, User } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/bookings', icon: Calendar, label: 'Activity' },
    { path: '/profile', icon: User, label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[1001] bg-white border-t border-gray-100 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="flex justify-around items-center w-full max-w-md mx-auto h-20 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center flex-1 gap-1 group transition-all"
            >
              <div className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'scale-100'}`}>
                <Icon
                  size={24}
                  strokeWidth={isActive ? 3 : 2}
                  className={`${isActive ? 'text-black' : 'text-gray-400'}`}
                />
              </div>

              <span className={`text-[10px] font-bold tracking-tight transition-colors duration-200 ${isActive ? 'text-black' : 'text-gray-500'
                }`}>
                {item.label}
              </span>

              {/* Uber-style underline indicator: subtle and clean */}
              <div className={`h-1 w-1 rounded-full mt-1 transition-all ${isActive ? 'bg-black opacity-100' : 'bg-transparent opacity-0'
                }`} />
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;