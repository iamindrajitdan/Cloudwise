import { useState, useEffect } from 'react';
import axios from 'axios';

export default function SavingsPlan() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/savings-plan`)
      .then(res => { setData(res.data.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!data) return <div className="text-center py-8">No data available</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Savings Plan Analyzer</h1>
      
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-8 rounded-2xl text-white">
        <div className="text-sm opacity-90">Potential Monthly Savings</div>
        <div className="text-5xl font-bold mt-2">${data.potentialMonthlySavings}</div>
        <div className="text-sm opacity-90 mt-1">Switch to {data.recommendation === 'savings-plan' ? 'Savings Plans' : 'Reserved Instances'}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-500 mb-1">Savings Plans</div>
          <div className="text-4xl font-bold text-slate-900 dark:text-white">{data.currentCoverage.savingsPlans}%</div>
          <div className="text-xs text-slate-400 mt-1">Current coverage</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-500 mb-1">Reserved Instances</div>
          <div className="text-4xl font-bold text-slate-900 dark:text-white">{data.currentCoverage.reservedInstances}%</div>
          <div className="text-xs text-slate-400 mt-1">Current coverage</div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
        <p className="text-slate-700 dark:text-slate-300">{data.analysis}</p>
      </div>
    </div>
  );
}
