import { useState, useEffect } from 'react';
import axios from 'axios';

export default function SpotAdvisor() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/spot-advisor`)
      .then(res => { setData(res.data.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!data) return <div className="text-center py-8">No data available</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Spot Instance Advisor</h1>
      
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-8 rounded-2xl text-white">
        <div className="text-sm opacity-90">Estimated Monthly Savings</div>
        <div className="text-5xl font-bold mt-2">${data.estimatedMonthlySavings}</div>
        <div className="text-sm opacity-90 mt-1">{data.totalRecommendations} instances can use Spot</div>
      </div>

      <div className="space-y-3">
        {data.recommendations.map((rec, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono text-slate-400">{rec.instanceId}</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                    {rec.instanceType}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    rec.interruptionRate === 'low' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {rec.interruptionRate} risk
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-slate-500">On-Demand: ${rec.currentPrice}/hr</span>
                  <span className="text-emerald-600 font-semibold">Spot: ${rec.spotPrice}/hr</span>
                </div>
              </div>
              <div className="text-right ml-6">
                <div className="text-3xl font-bold text-emerald-600">{rec.potentialSavings}</div>
                <div className="text-xs text-slate-400">savings</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
