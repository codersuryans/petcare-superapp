import React from 'react';
import { Heart, Search } from 'lucide-react';

const pets = [
  { id: 1, name: 'Max', breed: 'Golden Retriever', age: '2 yrs', status: 'Available', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 2, name: 'Luna', breed: 'Siamese Cat', age: '1 yr', status: 'Pending', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 3, name: 'Bella', breed: 'Beagle', age: '3 mos', status: 'Adopted', image: 'https://images.unsplash.com/photo-1537151608804-ea2f1cb01e47?auto=format&fit=crop&q=80&w=400&h=400' },
];

export default function Shelter() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Shelter & Adoption</h1>
          <p className="text-slate-500">Manage adoption requests and available pets.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white px-4 py-2 rounded-xl flex items-center gap-2 border border-slate-200">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search pets..." className="outline-none text-sm w-40" />
          </div>
          <button className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors shadow-lg shadow-rose-500/30">
            <Heart className="w-4 h-4" /> Add Pet for Adoption
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map(pet => (
          <div key={pet.id} className="glass rounded-2xl overflow-hidden group">
            <div className="h-56 overflow-hidden relative">
              <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                  pet.status === 'Available' ? 'bg-green-100 text-green-700' :
                  pet.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  {pet.status}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-800">{pet.name}</h3>
              <div className="flex items-center justify-between mt-2 text-sm text-slate-500">
                <span>{pet.breed}</span>
                <span className="bg-slate-100 px-2 py-1 rounded-md">{pet.age}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-sm font-medium text-slate-600">3 Requests</span>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
