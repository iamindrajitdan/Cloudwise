import { useState, useEffect } from 'react';
import axios from 'axios';

export default function MultiAccount() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/multi-account`)
      .then(res => { setData(res.data.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!data) return <div className="text-center py-8">No data available</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Multi-Account Consolidation</h1>
      
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="text-sm text-slate-500 mb-1">Total Cost Across {data.totalAccounts} Accounts</div>
        <div className="text-5xl font-bold text-slate-900 dark:text-white">${data.totalCost}</div>
      </div>

      <div className="space-y-3">
        {data.accounts.map((account, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center mb-3">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{account.accountName}</div>
                <div className="text-xs text-slate-400 font-mono">{account.accountId}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-slate-900 dark:text-white">${account.cost}</div>
                <div className="text-xs text-slate-400">{account.percentage}%</div>
              </div>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <div className={`h-2 rounded-full ${idx === 0 ? 'bg-gradient-to-r from-rose-500 to-pink-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`} style={{ width: `${account.percentage}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
