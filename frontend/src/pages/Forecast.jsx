import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Forecast() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/forecast`)
      .then(res => { setData(res.data.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!data) return <div className="text-center py-8">No data available</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Cost Forecast</h1>
      
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="text-sm text-slate-500 mb-1">90-Day Forecast</div>
        <div className="text-5xl font-bold text-slate-900 dark:text-white">${data.forecast90Days}</div>
        <div className="flex items-center gap-4 mt-4">
          <div className={`text-2xl font-semibold ${data.trend.startsWith('+') ? 'text-rose-600' : 'text-emerald-600'}`}>
            {data.trend}
          </div>
          <div className="text-sm text-slate-500">vs ${data.historicalAverage} avg</div>
        </div>
      </div>

      {data.alert && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-6 rounded-r-2xl">
          <div className="flex items-center gap-3">
            <div className="text-2xl">⚠️</div>
            <p className="text-amber-900 dark:text-amber-100 font-medium">{data.alert}</p>
          </div>
        </div>
      )}
    </div>
  );
}
