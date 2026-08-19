import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { ReraProject, ReraFinancial } from '../types';

interface AnalyticsDashboardProps {
  projects: ReraProject[];
  financials: ReraFinancial[];
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ projects, financials }) => {
  // State distribution data
  const stateMap: Record<string, number> = {};
  projects.forEach(p => {
    stateMap[p.state] = (stateMap[p.state] || 0) + 1;
  });
  const stateData = Object.entries(stateMap).map(([state, count]) => ({ state, count }));

  // Type distribution data
  const typeMap: Record<string, number> = {};
  projects.forEach(p => {
    typeMap[p.projectType] = (typeMap[p.projectType] || 0) + 1;
  });
  const typeData = Object.entries(typeMap).map(([name, value]) => ({ name, value }));

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#06B6D4'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Chart 1: Projects per State */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight flex items-center justify-between">
          Scraped Projects Distribution by State
          <span className="text-[10px] font-mono font-bold text-slate-400">Total States: {stateData.length}</span>
        </h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stateData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <XAxis dataKey="state" stroke="#64748B" fontSize={10} tickLine={false} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }}
              />
              <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Project Types */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">
          Project Category & Type Share
        </h3>
        <div className="h-56 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={typeData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {typeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
