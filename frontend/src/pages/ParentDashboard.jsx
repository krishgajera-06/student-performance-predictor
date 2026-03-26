import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Star, AlertTriangle, CheckCircle2, TrendingUp, Calendar, User, Search, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { COLORS } from '../utils/mockData';
import { api } from '../services/api';

const trendData = [
  { month: 'Jan', score: 75, attendance: 85 },
  { month: 'Feb', score: 80, attendance: 90 },
  { month: 'Mar', score: 85, attendance: 95 },
  { month: 'Apr', score: 82, attendance: 88 },
  { month: 'May', score: 90, attendance: 98 },
  { month: 'Jun', score: 92, attendance: 96 },
];

const ParentDashboard = () => {
  const [child, setChild] = React.useState(null);

  React.useEffect(() => {
    api.get('/parent/child-performance').then(setChild).catch(console.error);
  }, []);

  if (!child) {
    return <div className="h-screen flex items-center justify-center font-bold text-xl text-foreground/50">Loading child data...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            Child Performance
          </h1>
          <p className="text-foreground/70 mt-1">Monitor {child.name}'s academic progress and attendance.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 max-w-[200px]">
          <Download size={18} />
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-3xl flex items-center gap-4">
          <div className="p-4 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-2xl"><User size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Student Name</p><h3 className="text-2xl font-black">{child.name}</h3></div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-3xl flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl"><Brain size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Predicted Score</p><h3 className="text-2xl font-black">{child.predicted_score}%</h3></div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-3xl flex items-center gap-4">
          <div className="p-4 rounded-2xl" style={{ backgroundColor: `${COLORS[child.performance_level]}20`, color: COLORS[child.performance_level] }}>
            {child.performance_level === 'Excellent' ? <CheckCircle2 size={28} /> : child.performance_level === 'Good' ? <Star size={28} /> : <AlertTriangle size={28} />}
          </div>
          <div>
            <p className="text-sm text-foreground/60 font-medium">Performance Level</p>
            <h3 className="text-2xl font-black" style={{ color: COLORS[child.performance_level] }}>{child.performance_level}</h3>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="text-emerald-500" /> Score Trend
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                <RechartsTooltip contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.8)', color: 'white', borderRadius: '8px', border: 'none'}} />
                <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={4} dot={{r: 6, fill: '#10b981', stroke: 'white', strokeWidth: 2}} activeDot={{r: 8}} name="Predicted Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Calendar className="text-emerald-500" /> Attendance vs Performance
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                <RechartsTooltip contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.8)', color: 'white', borderRadius: '8px', border: 'none'}} cursor={{fill: 'rgba(16, 185, 129, 0.1)'}} />
                <Legend iconType="circle" />
                <Bar dataKey="attendance" fill="#3b82f6" name="Attendance %" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="score" fill="#10b981" name="Score %" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParentDashboard;
