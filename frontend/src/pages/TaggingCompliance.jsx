import { useState, useEffect } from 'react';
import axios from 'axios';

export default function TaggingCompliance() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/tagging`)
      .then(res => { setData(res.data.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!data) return <div className="text-center py-8">No data available</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Tagging Compliance</h1>
      
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm text-slate-500 mb-1">Compliance Rate</div>
            <div className="text-5xl font-bold text-emerald-600">{data.complianceRate}%</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500 mb-1">Untagged</div>
            <div className="text-5xl font-bold text-rose-600">{data.untaggedCount}</div>
          </div>
        </div>
        <div className="flex gap-2 mt-6">
          {data.requiredTags.map((tag, idx) => (
            <span key={idx} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {data.untaggedResources.map((resource, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    resource.type === 'EC2' ? 'bg-orange-100 text-orange-700' :
                    resource.type === 'S3' ? 'bg-emerald-100 text-emerald-700' :
                    'bg-indigo-100 text-indigo-700'
                  }`}>
                    {resource.type}
                  </span>
                </div>
                <div className="font-mono text-sm text-slate-900 dark:text-white">{resource.id}</div>
                <div className="flex gap-1 mt-2">
                  {resource.missingTags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-200 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
