import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Users, TrendingUp, AlertCircle, Eye, Download } from 'lucide-react';
import { COLORS } from '../utils/mockData';
import { api } from '../services/api';

const AdminDashboard = () => {
  const [data, setData] = React.useState({ students: [], users: [] });

  React.useEffect(() => {
    api.get('/admin/all-data').then(setData).catch(console.error);
  }, []);

  const totalStudents = data.students.length;
  const avgScore = totalStudents > 0 
    ? (data.students.reduce((sum, s) => sum + s.predicted_score, 0) / totalStudents).toFixed(1)
    : 0;

  const distributionCounts = data.students.reduce((acc, curr) => {
    acc[curr.performance_level] = (acc[curr.performance_level] || 0) + 1;
    return acc;
  }, {});

  const distributionData = Object.keys(COLORS).map(level => ({
    name: level,
    value: distributionCounts[level] || 0,
    color: COLORS[level]
  }));

  const scatterData = [...data.students].sort((a,b) => a.study_hours - b.study_hours).map(s => ({
    name: s.name.split(' ')[0],
    studyHours: s.study_hours,
    score: s.predicted_score
  }));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-red-500 bg-clip-text text-transparent">
            System Overview
          </h1>
          <p className="text-foreground/70 mt-1">Global administrative analytics & insights.</p>
        </div>
        <button className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-500/20 max-w-[200px]">
          <Download size={18} />
          Export Global Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl"><Users size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Total Students</p><h3 className="text-2xl font-black">{totalStudents}</h3></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-2xl"><TrendingUp size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Global Average Score</p><h3 className="text-2xl font-black">{avgScore}%</h3></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 rounded-2xl"><AlertCircle size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Performance Distribution</p><h3 className="text-2xl font-black">Normal</h3></div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="glass p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-6">Score Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distributionData} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.8)', color: 'white', borderRadius: '8px', border: 'none'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {distributionData.map(item => (
              <div key={item.name} className="flex items-center gap-2 text-sm font-medium">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="glass p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-6">Study Hours vs Score</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scatterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} vertical={false} />
                <XAxis dataKey="studyHours" name="Study Hours" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                <RechartsTooltip cursor={{stroke: 'rgba(225, 29, 72, 0.2)', strokeWidth: 2}} contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.8)', color: 'white', borderRadius: '8px', border: 'none'}} />
                <Line type="monotone" dataKey="score" stroke="#e11d48" strokeWidth={4} dot={{r: 6, fill: '#e11d48', stroke: 'white', strokeWidth: 2}} activeDot={{r: 8}} name="Predicted Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
