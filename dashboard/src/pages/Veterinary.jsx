import React, { useEffect, useState } from 'react';
import { User, Phone, MapPin, Loader2, Edit2, Check, X, ShieldCheck, Star, Plus } from 'lucide-react';
import { dashboardService } from '../services/api';

export default function Veterinary() {
  const [vets, setVets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [newVet, setNewVet] = useState({ name: '', specialty: '', clinicName: '', address: '', phone: '' });

  const fetchVets = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getVets();
      setVets(res.data);
    } catch (err) {
      console.error('Failed to fetch vets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVets();
  }, []);

  const handleEdit = (vet) => {
    setEditingId(vet._id);
    setEditValues({
      name: vet.name,
      specialty: vet.specialty,
      clinicName: vet.clinicName,
      phone: vet.contact?.phone || '',
      address: vet.address || ''
    });
  };

  const handleSave = async (id) => {
    try {
      const updateData = {
        name: editValues.name,
        specialty: editValues.specialty,
        clinicName: editValues.clinicName,
        phone: editValues.phone,
        address: editValues.address
      };
      await dashboardService.updateVet(id, updateData);
      setEditingId(null);
      fetchVets();
    } catch (err) {
      alert('Failed to update vet details');
    }
  };

  const handleAddVet = async () => {
    if (!newVet.name || !newVet.clinicName) {
      alert('Please fill Name and Clinic');
      return;
    }
    try {
      // Re-using registerVet logic from backend (POST /api/auth/vets)
      // This requires the dashboard user to be authorized if it's protected
      // For now, testing the endpoint
      await dashboardService.addVet(newVet);
      setShowAddModal(false);
      setNewVet({ name: '', specialty: '', clinicName: '', address: '', phone: '' });
      fetchVets();
      alert('Veterinarian added successfully!');
    } catch (err) {
      alert('Failed to add veterinarian. Ensure you are logged in or port 5000 is accessible.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white/60 p-6 rounded-2xl shadow-sm border border-slate-200 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Veterinary Partners</h1>
          <p className="text-slate-500 mt-1">Manage registered veterinarians and clinic details.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-primary-500/30 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add New Vet
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vets.map((vet) => (
            <div key={vet._id} className="glass p-6 rounded-2xl border border-slate-200 relative group hover:shadow-xl transition-shadow duration-300">
              {editingId === vet._id ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-slate-800">Edit Vet Details</h3>
                    <div className="flex gap-2">
                        <button onClick={() => handleSave(vet._id)} className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-md shadow-green-200"><Check className="w-4 h-4" /></button>
                        <button onClick={() => setEditingId(null)} className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="grid gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Doctor Name</label>
                      <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" value={editValues.name} onChange={e => setEditValues({...editValues, name: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Specialty</label>
                      <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" value={editValues.specialty} onChange={e => setEditValues({...editValues, specialty: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clinic Name</label>
                      <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" value={editValues.clinicName} onChange={e => setEditValues({...editValues, clinicName: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Address</label>
                      <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" value={editValues.address} onChange={e => setEditValues({...editValues, address: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</label>
                      <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" value={editValues.phone} onChange={e => setEditValues({...editValues, phone: e.target.value})} />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <button onClick={() => handleEdit(vet)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center text-primary-600 shadow-inner">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">{vet.name}</h3>
                      <p className="text-primary-600 text-sm font-semibold bg-primary-50 px-2 py-0.5 rounded-md inline-block">{vet.specialty}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 border-t border-slate-100 pt-5">
                    <div className="flex items-start gap-3 text-slate-600">
                      <ShieldCheck className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-0.5">Clinic</p>
                        <p className="text-sm font-medium">{vet.clinicName}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-slate-600">
                      <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-0.5">Location</p>
                         <p className="text-sm font-medium">{vet.address || 'Not specified'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-slate-600">
                      <Phone className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-0.5">Contact</p>
                        <p className="text-sm font-medium">{vet.contact?.phone || 'No phone'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-xl">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-bold text-slate-800">{vet.rating || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-green-50 px-3 py-1.5 rounded-xl border border-green-100">
                       <ShieldCheck className="w-4 h-4 text-green-600" />
                       <span className="text-xs font-bold text-green-700 uppercase tracking-tight">Verified Partner</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add New Vet Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">Register New Partner</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="w-5 h-5 text-slate-500" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">Full Name</label>
                <input 
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" 
                  placeholder="e.g. Dr. Satish"
                  value={newVet.name}
                  onChange={e => setNewVet({...newVet, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">Specialty</label>
                <input 
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" 
                  placeholder="e.g. Pet Surgeon"
                  value={newVet.specialty}
                  onChange={e => setNewVet({...newVet, specialty: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-1 block">Clinic Name</label>
                  <input 
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" 
                    placeholder="Clinic Name"
                    value={newVet.clinicName}
                    onChange={e => setNewVet({...newVet, clinicName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-1 block">Phone</label>
                  <input 
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" 
                    placeholder="9988776655"
                    value={newVet.phone}
                    onChange={e => setNewVet({...newVet, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">Address</label>
                <textarea 
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" 
                  rows="2"
                  placeholder="Full Clinic Address"
                  value={newVet.address}
                  onChange={e => setNewVet({...newVet, address: e.target.value})}
                ></textarea>
              </div>
            </div>

            <button 
              onClick={handleAddVet}
              className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/30 transition-all active:scale-95"
            >
              Add Veterinarian
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
