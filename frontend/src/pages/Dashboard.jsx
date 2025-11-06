import { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { api } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function Dashboard() {
  const [costData, setCostData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCosts();
  }, []);

  const fetchCosts = async () => {
    try {
      const response = await api.getCosts();
      setCostData(response.data);
    } catch (error) {
      console.error('Error fetching costs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-slate-500">Loading...</div></div>;
  }

  const totalCost = costData?.summary?.totalCost || 0;
  const avgDaily = (totalCost / 30).toFixed(0);

  const trendData = {
    labels: costData?.data?.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })) || [],
    datasets: [{
      label: 'AWS Cost',
      data: costData?.data?.map(d => d.totalCost) || [],
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 6
    }]
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-500 mb-1">Total Spend</div>
          <div className="text-4xl font-bold text-slate-900 dark:text-white">${totalCost}</div>
          <div className="text-xs text-slate-400 mt-1">Last 30 days</div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-500 mb-1">Daily Average</div>
          <div className="text-4xl font-bold text-slate-900 dark:text-white">${avgDaily}</div>
          <div className="text-xs text-emerald-600 mt-1">↓ 12% vs last month</div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-500 mb-1">Forecast</div>
          <div className="text-4xl font-bold text-slate-900 dark:text-white">${Math.round(totalCost * 1.05)}</div>
          <div className="text-xs text-slate-400 mt-1">Next 30 days</div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold mb-4">Cost Trend</h2>
        <Line data={trendData} options={{ 
          responsive: true, 
          maintainAspectRatio: true,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }
        }} />
      </div>
    </div>
  );
}

export default Dashboard;
