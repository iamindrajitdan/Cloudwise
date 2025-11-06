import { useState, useEffect } from 'react';
import { api } from '../services/api';

function Optimizations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOptimizations();
  }, []);

  const fetchOptimizations = async () => {
    try {
      const response = await api.getOptimizations();
      setRecommendations(response.data.data || []);
    } catch (error) {
      console.error('Error fetching optimizations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-slate-500">Loading...</div></div>;
  }

  const totalSavings = recommendations.reduce((sum, rec) => sum + rec.potentialSavings, 0);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-8 rounded-2xl text-white">
        <div className="text-sm opacity-90">Potential Monthly Savings</div>
        <div className="text-5xl font-bold mt-2">${totalSavings.toFixed(0)}</div>
        <div className="text-sm opacity-90 mt-1">{recommendations.length} recommendations</div>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    rec.priority === 'High' ? 'bg-rose-100 text-rose-700' : 
                    rec.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {rec.priority}
                  </span>
                  <span className="text-xs text-slate-400">{rec.resourceType}</span>
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white">{rec.resourceId}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{rec.recommendation || rec.reason}</p>
                {rec.currentType && (
                  <p className="text-xs text-slate-500 mt-2">{rec.currentType} → {rec.recommendedType}</p>
                )}
              </div>
              <div className="text-right ml-6">
                <div className="text-2xl font-bold text-emerald-600">${rec.potentialSavings.toFixed(0)}</div>
                <div className="text-xs text-slate-400">per month</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Optimizations;
