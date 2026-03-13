import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ActivityChart = ({ events }) => {
  const chartData = useMemo(() => {
    if (!events || events.length === 0) return [];

    // Filter to PushEvents
    const pushEvents = events.filter(e => e.type === 'PushEvent');
    
    // Group by month for the past year
    const months = Array.from({ length: 12 }, (_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - (11 - i));
      return {
        key: `${d.getFullYear()}-${d.getMonth()}`,
        name: d.toLocaleString('default', { month: 'short' }),
        commits: 0
      };
    });

    const monthMap = new Map(months.map(m => [m.key, m]));

    pushEvents.forEach(event => {
      const d = new Date(event.created_at);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (monthMap.has(key)) {
        const month = monthMap.get(key);
        // Count actual commits pushed
        month.commits += event.payload.commits ? event.payload.commits.length : 1;
      }
    });

    return months;
  }, [events]);

  if (chartData.length === 0) {
    return (
      <div className="bg-github-card border border-github-border rounded-xl p-6 h-80 flex items-center justify-center text-github-muted">
        No recent push activity found.
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-github-dark border border-github-border p-3 rounded-lg shadow-xl shrink-0 whitespace-nowrap">
          <p className="text-white font-medium mb-1">{payload[0].payload.name}</p>
          <p className="text-primary-500 font-bold">{payload[0].value} commits</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-github-card border border-github-border rounded-xl p-6 h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-6 flex items-center shrink-0">
        <span className="w-1.5 h-6 bg-primary-500 rounded-full mr-3"></span>
        Commit Activity Overview (Recent Events)
      </h3>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8b949e', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8b949e', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
            <Bar dataKey="commits" radius={[4, 4, 0, 0]} maxBarSize={60}>
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.commits > 0 ? '#3b82f6' : '#30363d'} 
                  className={entry.commits > 0 ? 'hover:fill-blue-400 transition-colors cursor-pointer' : ''}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-github-muted mt-4 text-center shrink-0">
        Based on the latest 100 public events (API Limitation)
      </p>
    </div>
  );
};

export default ActivityChart;
