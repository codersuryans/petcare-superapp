import React, { useEffect, useState } from 'react';
import { PackageSearch, Plus, Filter, Loader2, Edit2, Check, X } from 'lucide-react';
import { dashboardService } from '../services/api';

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});

  const fetchInventory = async () => {
    try {
      const res = await dashboardService.getInventory();
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleEdit = (product) => {
    setEditingId(product._id);
    setEditValues({
      name: product.name,
      stock: product.stock,
      price: product.price
    });
  };

  const handleSave = async (id) => {
    try {
      await dashboardService.updateProduct(id, editValues);
      setEditingId(null);
      fetchInventory();
    } catch (err) {
      alert('Failed to update product');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Pet Store Inventory</h1>
          <p className="text-slate-500">Manage products, stock levels, and pricing (Currency: INR ₹).</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-2 font-medium transition-colors" onClick={() => alert('Filtering coming soon!')}>
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors shadow-lg shadow-primary-500/30" onClick={() => alert('Add Product functionality coming soon!')}>
            <Plus className="w-5 h-5" /> Add Product
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
        </div>
      ) : (
        <div className="glass rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-200 text-slate-500 text-sm">
              <tr>
                <th className="p-4 font-medium">Product Name</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Stock Units</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Price (₹)</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 overflow-hidden">
                        {product.image ? (
                           <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                           <PackageSearch className="w-5 h-5" />
                        )}
                      </div>
                      {editingId === product._id ? (
                        <input 
                          className="border rounded px-2 py-1 text-sm bg-white" 
                          value={editValues.name} 
                          onChange={(e) => setEditValues({...editValues, name: e.target.value})}
                        />
                      ) : (
                        <span className="font-semibold text-slate-800">{product.name}</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">{product.category}</td>
                  <td className="p-4 font-medium text-slate-800">
                    {editingId === product._id ? (
                      <input 
                        type="number"
                        className="w-20 border rounded px-2 py-1 text-sm bg-white" 
                        value={editValues.stock} 
                        onChange={(e) => setEditValues({...editValues, stock: parseInt(e.target.value)})}
                      />
                    ) : (
                      <>{product.stock} units</>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.stock > 10 ? 'bg-green-100 text-green-700' :
                      product.stock > 0 ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium">
                    {editingId === product._id ? (
                      <div className="flex items-center gap-1">
                        <span>₹</span>
                        <input 
                          type="number"
                          className="w-20 border rounded px-2 py-1 text-sm bg-white" 
                          value={editValues.price} 
                          onChange={(e) => setEditValues({...editValues, price: parseFloat(e.target.value)})}
                        />
                      </div>
                    ) : (
                      <>₹{product.price.toLocaleString('en-IN')}</>
                    )}
                  </td>
                  <td className="p-4">
                    {editingId === product._id ? (
                      <div className="flex gap-2">
                        <button onClick={() => handleSave(product._id)} className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"><Check className="w-4 h-4" /></button>
                        <button onClick={() => setEditingId(null)} className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300"><X className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <button onClick={() => handleEdit(product)} className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
