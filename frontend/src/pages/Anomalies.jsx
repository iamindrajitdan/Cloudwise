import { useState, useEffect } from 'react';
import { api } from '../services/api';

function Anomalies() {
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnomalies();
  }, []);

  const fetchAnomalies = async () => {
    try {
      const response = await api.getAnomalies();
      setAnomalies(response.data.data || []);
    } catch (error) {
      console.error('Error fetching anomalies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-slate-500">Loading...</div></div>;
  }

  return (
    <div className="space-y-6">
      {anomalies.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 p-12 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
          <div className="text-6xl mb-4">✅</div>
          <div className="text-xl font-semibold text-slate-900 dark:text-white">All Clear</div>
          <div className="text-slate-500 mt-2">No cost anomalies detected</div>
        </div>
      ) : (
        <div className="space-y-3">
          {anomalies.map((anomaly) => (
            <div key={anomaly.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border-l-4 ${
              anomaly.severity === 'Critical' ? 'border-rose-500' :
              anomaly.severity === 'High' ? 'border-orange-500' :
              anomaly.severity === 'Medium' ? 'border-amber-500' : 'border-blue-500'
            } shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      anomaly.severity === 'Critical' ? 'bg-rose-100 text-rose-700' :
                      anomaly.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                      anomaly.severity === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {anomaly.severity}
                    </span>
                    <span className="text-xs text-slate-400">{anomaly.service}</span>
                    <span className="text-xs text-slate-400">{new Date(anomaly.date).toLocaleDateString()}</span>
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white">{anomaly.message}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="text-slate-500">Expected: ${anomaly.expectedCost}</span>
                    <span className="text-slate-900 dark:text-white font-semibold">Actual: ${anomaly.actualCost}</span>
                    <span className="text-rose-600 font-semibold">+{anomaly.deviation}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Anomalies;
