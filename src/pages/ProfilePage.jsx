import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, ChevronLeft, MapPin, Bell, Palette, CreditCard, ChevronRight, Camera } from 'lucide-react';

// Production Utilities
import { getStoredUser, clearUserSession } from '../utils/storage';
import { THEMES, applyTheme } from '../utils/theme';
import BottomNav from '../components/BottomNav';

const SETTINGS_ITEMS = [
  { id: 'address', label: 'Saved Addresses', icon: MapPin },
  { id: 'payments', label: 'Payment Methods', icon: CreditCard },
  { id: 'notifs', label: 'Notifications', icon: Bell },
];

const ProfilePage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const userData = getStoredUser() || { name: 'Guest', mobile: '0000000000' };

  // State for Profile Image
  const [profileImg, setProfileImg] = useState(localStorage.getItem('user-avatar') || null);
  const currentTheme = localStorage.getItem('app-theme') || 'yellow';

  useEffect(() => {
    applyTheme(currentTheme);
  }, [currentTheme]);

  // Logic: Handle Image Selection & Conversion
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setProfileImg(base64String);
        localStorage.setItem('user-avatar', base64String); // Persist even on refresh
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    clearUserSession();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-base transition-colors duration-500 pb-32 font-sans">

      <header className="px-6 py-8 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center bg-surface border border-gray-100/10 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Profile Settings</h1>
        <div className="w-10" />
      </header>

      <div className="px-6 max-w-md mx-auto space-y-8">

        {/* Profile Section with Upload Trigger */}
        <div className="flex flex-col items-center text-center space-y-4 py-4">
          <div className="relative">
            <button
              onClick={() => fileInputRef.current.click()}
              className="w-24 h-24 bg-surface border border-gray-100/10 rounded-[2.5rem] flex items-center justify-center overflow-hidden shadow-2xl relative group active:scale-95 transition-all"
            >
              {profileImg ? (
                <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-black">{userData.name.charAt(0)}</span>
              )}

              {/* Camera Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera size={24} className="text-white" />
              </div>
            </button>

            {/* Hidden Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />

            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-brand rounded-full border-4 border-bg-main flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-black rounded-full" />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black tracking-tight">{userData.name}</h2>
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">+91 {userData.mobile}</p>
          </div>
        </div>

        {/* --- Theme Switcher Section --- */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1 opacity-40">
            <Palette size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Appearance</span>
          </div>
          <div className="bg-surface p-1.5 rounded-2xl border border-gray-100/10 flex gap-1 shadow-sm">
            {Object.keys(THEMES).map((themeKey) => (
              <button
                key={themeKey}
                onClick={() => { applyTheme(themeKey); window.location.reload(); }}
                className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${currentTheme === themeKey ? 'bg-brand text-black shadow-inner' : 'text-gray-400'
                  }`}
              >
                {themeKey}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Menu */}
        <div className="bg-surface rounded-3xl overflow-hidden border border-gray-100/10 shadow-sm">
          {SETTINGS_ITEMS.map((item, index) => (
            <button key={item.id} className={`w-full px-6 py-5 flex items-center justify-between group active:bg-gray-100/5 ${index !== SETTINGS_ITEMS.length - 1 ? 'border-b border-gray-100/5' : ''}`}>
              <div className="flex items-center gap-4">
                <item.icon size={18} className="opacity-40 group-hover:text-brand transition-colors" />
                <span className="font-bold text-sm">{item.label}</span>
              </div>
              <ChevronRight size={16} className="opacity-20" />
            </button>
          ))}
        </div>

        <button onClick={handleLogout} className="w-full py-5 bg-red-500/5 hover:bg-red-500/10 text-red-500 rounded-3xl font-black text-xs uppercase tracking-widest border border-red-500/10 active:scale-[0.98]">
          Terminate Session
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default ProfilePage;