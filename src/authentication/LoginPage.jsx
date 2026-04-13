import React, { useState, useEffect } from 'react';
import { ArrowLeft, Car, Loader2, Building2, UserCircle, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = "http://localhost:5000/api/auth";

const LoginPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); 
  const [role, setRole] = useState('user'); 
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', mobile: '' });
  const [error, setError] = useState('');

  // 1. Session Check
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        if (parsedUser.role === 'admin') {
          navigate('/admin-dashboard', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleanValue = (name === 'mobile') ? value.replace(/\D/g, "") : value;
    setFormData(prev => ({ ...prev, [name]: cleanValue }));
    setError(''); 
  };

  const handleDirectAccess = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // DIRECT SYNC: Sending data to backend without Firebase OTP
      const response = await axios.post(`${API_URL}/sync-user`, {
        mobile: formData.mobile,
        name: formData.name || "Anonymous Driver",
        role: role // 'admin' or 'user' selected in Step 0
      });

      if (response.data.success) {
        // Store session data
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);

        // Redirect based on role
        if (response.data.user.role === 'admin') {
          navigate('/admin-dashboard', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      }
    } catch (err) {
      console.error("Direct Access Failure:", err);
      setError(err.response?.data?.message || "Internal Protocol Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-4">
      <div className="bg-surface rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden relative border border-white/5">
        
        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="absolute left-6 top-10 p-2 bg-bg-main rounded-full text-text-base transition-all z-10">
            <ArrowLeft size={20} />
          </button>
        )}

        <div className="px-8 pt-10 pb-6 flex flex-col items-center">
          <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-brand/20">
            <ShieldCheck size={32} strokeWidth={3} className="text-black" />
          </div>
          <h1 className="text-2xl font-black text-center text-text-base italic uppercase tracking-tighter">
            {step === 0 ? "Identify Role" : "Direct Access"}
          </h1>
          {step !== 0 && (
            <span className="text-[10px] font-bold text-brand uppercase tracking-widest mt-1">
              Bypassing External Auth • {role === 'admin' ? "Owner" : "User"}
            </span>
          )}
        </div>

        {step === 0 ? (
          <div className="px-8 pb-10 space-y-4">
            <button 
              onClick={() => { setRole('user'); setStep(1); }}
              className="w-full p-6 bg-bg-main border border-white/5 rounded-3xl flex items-center gap-4 hover:border-brand transition-all group text-left"
            >
              <UserCircle size={32} className="text-gray-500 group-hover:text-brand" />
              <div>
                <p className="text-xs font-black text-text-base uppercase">Parking User</p>
                <p className="text-[9px] text-gray-500 uppercase">Find & Book Vaults</p>
              </div>
            </button>

            <button 
              onClick={() => { setRole('admin'); setStep(1); }}
              className="w-full p-6 bg-bg-main border border-white/5 rounded-3xl flex items-center gap-4 hover:border-brand transition-all group text-left"
            >
              <Building2 size={32} className="text-gray-500 group-hover:text-brand" />
              <div>
                <p className="text-xs font-black text-text-base uppercase">Parking Owner</p>
                <p className="text-[9px] text-gray-500 uppercase">Deploy & Manage Spaces</p>
              </div>
            </button>
          </div>
        ) : (
          <form onSubmit={handleDirectAccess} className="px-8 pb-10">
            <div className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] p-3 rounded-xl font-bold text-center uppercase">
                  {error}
                </div>
              )}
              
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-gray-500 ml-1">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="Enter Name" 
                  className="w-full px-5 py-4 bg-bg-main rounded-2xl border border-white/5 text-text-base outline-none focus:border-brand" 
                  value={formData.name} 
                  onChange={handleChange} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-gray-500 ml-1">Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-gray-500">+91</span>
                  <input 
                    type="tel" 
                    name="mobile" 
                    required 
                    maxLength="10" 
                    placeholder="00000 00000" 
                    className="w-full pl-14 pr-5 py-4 bg-bg-main rounded-2xl border border-white/5 text-text-base outline-none focus:border-brand" 
                    value={formData.mobile} 
                    onChange={handleChange} 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading} 
                className={`w-full py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 ${loading ? 'bg-gray-800' : 'bg-brand text-black shadow-lg shadow-brand/20'}`}
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : "Initiate Direct Access"}
              </button>
              
              <p className="text-[8px] text-center text-gray-600 uppercase font-bold tracking-widest mt-4">
                Development Bypass Active
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;