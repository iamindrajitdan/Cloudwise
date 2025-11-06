import { useState, useEffect } from 'react';
import { api } from '../services/api';

function Allocations() {
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllocations();
  }, []);

  const fetchAllocations = async () => {
    try {
      const response = await api.getAllocations();
      setAllocations(response.data.data || []);
    } catch (error) {
      console.error('Error fetching allocations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-slate-500">Loading...</div></div>;
  }

  const totalCost = allocations.reduce((sum, a) => sum + a.totalCost, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="text-sm text-slate-500 mb-1">Total Cost by Environment</div>
        <div className="text-4xl font-bold text-slate-900 dark:text-white">${totalCost}</div>
      </div>

      <div className="space-y-3">
        {allocations.map((allocation, index) => {
          const percentage = ((allocation.totalCost / totalCost) * 100).toFixed(1);
          return (
            <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-center mb-3">
                <div className="font-semibold text-slate-900 dark:text-white">{allocation.tagValue}</div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">${allocation.totalCost}</div>
                  <div className="text-xs text-slate-400">{percentage}%</div>
                </div>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Allocations;
