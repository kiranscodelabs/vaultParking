import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, LayoutDashboard, Car, LogOut, X, MapPin, IndianRupee, Layers, Menu, Image as ImageIcon, Loader2, Bike } from 'lucide-react';
import axios from 'axios';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [spaces, setSpaces] = useState([]);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [fetchError, setFetchError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    carPrice: '',
    bikePrice: '',
    carSlots: '',
    bikeSlots: '',
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData || userData.role !== 'admin') {
      navigate('/login');
    } else {
      setUser(userData);
      // ✅ FIX 4: LoginPage stores user as { id, name, mobile, role } — key is 'id' not '_id'
      // Old code: fetchSpaces(userData._id)  ← undefined, so route was /api/parking/owner/undefined
      // New code: userData.id is the correct key (set by authController: id: user._id)
      fetchSpaces(userData.id || userData._id);
    }
  }, [navigate]);

  const fetchSpaces = async (ownerId) => {
    if (!ownerId) {
      setFetchError('Could not resolve owner ID');
      return;
    }
    try {
      setFetchError('');
      const res = await axios.get(`http://localhost:5000/api/parking/owner/${ownerId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setSpaces(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setFetchError('Failed to load spaces');
    }
  };

  const handleAddSpace = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('address', formData.address);
      data.append('carPrice', formData.carPrice);
      data.append('bikePrice', formData.bikePrice);
      data.append('carSlots', formData.carSlots);
      data.append('bikeSlots', formData.bikeSlots);
      data.append('availableCarSlots', formData.carSlots);
      data.append('availableBikeSlots', formData.bikeSlots);

      if (imageFile) {
        data.append('image', imageFile);
      }

      const res = await axios.post('http://localhost:5000/api/parking/add', data, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}` 
        }
      });

      // ✅ FIX 5: Backend returns the space directly as res.status(201).json(newSpace)
      // Old code: res.data.parkingSpace  ← key doesn't exist → undefined appended to list
      // New code: res.data is the new space object directly
      setSpaces(prev => [res.data, ...prev]);

      setShowAddModal(false);
      // Reset form
      setFormData({ name: '', address: '', carPrice: '', bikePrice: '', carSlots: '', bikeSlots: '' });
      setImageFile(null);

    } catch (err) {
      console.error(err);
      alert("Deployment failed: " + (err.response?.data?.message || "Check server logs"));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSpace = async (spaceId) => {
    if (!window.confirm('Remove this parking space?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/parking/${spaceId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setSpaces(prev => prev.filter(s => s._id !== spaceId));
    } catch (err) {
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleLogout = () => { localStorage.clear(); navigate('/login'); };

  return (
    <div className="min-h-screen bg-bg-main text-text-base flex flex-col md:flex-row font-sans">

      {/* SIDEBAR */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-white/5 p-6 flex flex-col transform transition-transform duration-300 md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-brand rounded-lg text-black"><Car size={20} /></div>
          <span className="font-black italic uppercase tracking-tighter">Admin Panel</span>
        </div>
        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-brand text-black rounded-xl font-bold text-xs uppercase tracking-widest">
            <LayoutDashboard size={18} /> Dashboard
          </button>
        </nav>
        {user && (
          <div className="mb-4 px-4 py-3 bg-bg-main rounded-xl border border-white/5">
            <p className="text-[9px] text-gray-500 uppercase font-bold">Logged in as</p>
            <p className="text-xs font-bold text-text-base truncate">{user.name}</p>
            <p className="text-[9px] text-brand">{user.mobile}</p>
          </div>
        )}
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-red-500 font-bold text-xs uppercase transition-colors">
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Mobile sidebar toggle */}
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-[60] md:hidden p-2 bg-surface border border-white/10 rounded-xl"
      >
        <Menu size={20} />
      </button>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 md:p-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Parking Empire</h1>
            <p className="text-gray-500 text-[9px] font-black uppercase tracking-widest mt-1">
              {spaces.length} active space{spaces.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="bg-brand text-black px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 shadow-lg shadow-brand/20 hover:scale-105 transition-all"
          >
            <Plus size={16} /> New Listing
          </button>
        </header>

        {fetchError && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs uppercase font-bold">
            ⚠ {fetchError}
          </div>
        )}

        {/* LISTINGS GRID */}
        {spaces.length === 0 && !fetchError ? (
          <div className="text-center text-gray-600 text-xs uppercase font-bold tracking-widest py-20">
            No spaces deployed yet — create your first listing
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {spaces.map((space) => (
              <div key={space._id} className="bg-surface rounded-[2.5rem] overflow-hidden border border-white/5 group">
                <div className="h-44 bg-bg-main relative">
                  <img 
                    src={space.image || 'https://via.placeholder.com/400x176'} 
                    className="w-full h-full object-cover opacity-80" 
                    alt={space.name}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x176'; }}
                  />
                  <div className="absolute top-4 right-4 bg-brand text-black px-3 py-1 rounded-full text-[8px] font-black uppercase">
                    {space.status}
                  </div>
                  <button 
                    onClick={() => handleDeleteSpace(space._id)}
                    className="absolute top-4 left-4 bg-black/60 hover:bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <X size={12} />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black italic uppercase mb-1">{space.name}</h3>
                  <p className="text-gray-500 text-[10px] uppercase font-bold mb-6 flex items-center gap-1">
                    <MapPin size={10}/> {space.address}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-bg-main p-3 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-2 mb-1 opacity-50">
                        <Car size={12}/> <span className="text-[8px] font-black uppercase">Cars</span>
                      </div>
                      <p className="text-xs font-black italic">₹{space.carPrice}/hr</p>
                      <p className="text-[9px] text-gray-500">{space.availableCarSlots} / {space.carSlots} slots</p>
                    </div>
                    <div className="bg-bg-main p-3 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-2 mb-1 opacity-50">
                        <Bike size={12}/> <span className="text-[8px] font-black uppercase">Bikes</span>
                      </div>
                      <p className="text-xs font-black italic">₹{space.bikePrice}/hr</p>
                      <p className="text-[9px] text-gray-500">{space.availableBikeSlots} / {space.bikeSlots} slots</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ADD SPACE MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="bg-surface w-full max-w-2xl rounded-[3rem] border border-white/10 p-10 relative overflow-y-auto max-h-[90vh]">
            <button onClick={() => setShowAddModal(false)} className="absolute right-8 top-8 text-gray-500 hover:text-white">
              <X size={24} />
            </button>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8">Deploy Space</h2>
            
            <form onSubmit={handleAddSpace} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-gray-500">Space Name</label>
                  <input 
                    required 
                    value={formData.name}
                    className="w-full px-6 py-4 bg-bg-main rounded-2xl border border-white/5 outline-none focus:border-brand text-text-base" 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-gray-500">Address</label>
                  <input 
                    required 
                    value={formData.address}
                    className="w-full px-6 py-4 bg-bg-main rounded-2xl border border-white/5 outline-none focus:border-brand text-text-base" 
                    onChange={e => setFormData({...formData, address: e.target.value})} 
                  />
                </div>
              </div>

              {/* CAR SECTION */}
              <div className="p-6 bg-bg-main rounded-[2rem] border border-white/5 grid md:grid-cols-2 gap-5">
                <div className="md:col-span-2 flex items-center gap-2 text-brand font-black italic text-xs uppercase">
                  <Car size={16}/> Car Configuration
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-500">Hourly Rate (₹)</label>
                  <input 
                    required type="number" min="0"
                    value={formData.carPrice}
                    className="w-full px-5 py-3 bg-surface rounded-xl border border-white/5 outline-none focus:border-brand text-text-base" 
                    onChange={e => setFormData({...formData, carPrice: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-500">Total Slots</label>
                  <input 
                    required type="number" min="0"
                    value={formData.carSlots}
                    className="w-full px-5 py-3 bg-surface rounded-xl border border-white/5 outline-none focus:border-brand text-text-base" 
                    onChange={e => setFormData({...formData, carSlots: e.target.value})} 
                  />
                </div>
              </div>

              {/* BIKE SECTION */}
              <div className="p-6 bg-bg-main rounded-[2rem] border border-white/5 grid md:grid-cols-2 gap-5">
                <div className="md:col-span-2 flex items-center gap-2 text-brand font-black italic text-xs uppercase">
                  <Bike size={16}/> Bike Configuration
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-500">Hourly Rate (₹)</label>
                  <input 
                    required type="number" min="0"
                    value={formData.bikePrice}
                    className="w-full px-5 py-3 bg-surface rounded-xl border border-white/5 outline-none focus:border-brand text-text-base" 
                    onChange={e => setFormData({...formData, bikePrice: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-500">Total Slots</label>
                  <input 
                    required type="number" min="0"
                    value={formData.bikeSlots}
                    className="w-full px-5 py-3 bg-surface rounded-xl border border-white/5 outline-none focus:border-brand text-text-base" 
                    onChange={e => setFormData({...formData, bikeSlots: e.target.value})} 
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-gray-500">Hero Image (optional)</label>
                <input 
                  type="file" 
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-brand file:text-black file:font-bold file:cursor-pointer" 
                  onChange={e => setImageFile(e.target.files[0])} 
                />
              </div>

              <button 
                type="submit"
                disabled={loading} 
                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 ${loading ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-brand text-black shadow-brand/20'}`}
              >
                {loading ? <><Loader2 className="animate-spin" size={18} /> Deploying...</> : "Initialize Deployment"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
