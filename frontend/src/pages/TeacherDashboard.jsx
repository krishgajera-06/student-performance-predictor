import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Users, TrendingUp, AlertCircle, Search, Download } from 'lucide-react';
import { api } from '../services/api';

const performanceTrend = [
  { week: 'W1', avgScore: 70 },
  { week: 'W2', avgScore: 72 },
  { week: 'W3', avgScore: 75 },
  { week: 'W4', avgScore: 73 },
  { week: 'W5', avgScore: 78 },
];

const COLORS = {
  'Excellent': '#10b981',
  'Good': '#3b82f6',
  'Average': '#f59e0b',
  'Needs Improvement': '#ef4444'
};

const TeacherDashboard = () => {
  const [students, setStudents] = React.useState([]);

  React.useEffect(() => {
    api.get('/students').then(setStudents).catch(console.error);
  }, []);

  const totalStudents = students.length;
  const classAvg = totalStudents > 0 ? (students.reduce((sum, s) => sum + s.predicted_score, 0) / totalStudents).toFixed(1) : 0;
  const atRiskStudents = students.filter(s => s.performance_level === 'Needs Improvement').length;

  const distributionCounts = students.reduce((acc, curr) => {
    acc[curr.performance_level] = (acc[curr.performance_level] || 0) + 1;
    return acc;
  }, {});

  const distributionData = Object.keys(COLORS).map(level => ({
    name: level,
    value: distributionCounts[level] || 0,
    color: COLORS[level]
  }));
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            Class Overview
          </h1>
          <p className="text-foreground/70 mt-1">Monitor ML predictions and student analytics.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative glass rounded-xl flex items-center px-3">
            <Search size={18} className="text-foreground/50" />
            <input type="text" placeholder="Search students..." className="bg-transparent border-none focus:outline-none focus:ring-0 py-2 pl-2 w-48 text-sm" />
          </div>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all shadow-lg shadow-purple-500/20">
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl"><Users size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Total Students</p><h3 className="text-2xl font-black">{totalStudents}</h3></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-2xl"><TrendingUp size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">Class Average</p><h3 className="text-2xl font-black">{classAvg}%</h3></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-2xl"><AlertCircle size={28} /></div>
          <div><p className="text-sm text-foreground/60 font-medium">At Risk Students</p><h3 className="text-2xl font-black">{atRiskStudents}</h3></div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="glass p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-6">Performance Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} vertical={false} />
                <XAxis dataKey="week" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.8)', color: 'white', borderRadius: '8px', border: 'none'}} />
                <Line type="monotone" dataKey="avgScore" stroke="#8b5cf6" strokeWidth={4} dot={{r: 6, fill: '#8b5cf6', stroke: 'white', strokeWidth: 2}} activeDot={{r: 8}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="glass p-6 rounded-3xl">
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
          {/* Custom Legend */}
          <div className="flex justify-center gap-4 mt-4">
            {distributionData.map(item => (
              <div key={item.name} className="flex items-center gap-2 text-sm font-medium">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Student List Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-card-border">
          <h3 className="text-lg font-bold">Individual Predictions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black/5 dark:bg-white/5">
                <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Student Name</th>
                <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Attendance</th>
                <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Study Hrs/Day</th>
                <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Predicted Score</th>
                <th className="py-4 px-6 font-semibold text-sm text-foreground/70">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, idx) => (
                <tr key={student.id} className="border-b border-card-border/50 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 font-medium">{student.name}</td>
                  <td className="py-4 px-6">{student.attendance}%</td>
                  <td className="py-4 px-6">{student.study_hours}h</td>
                  <td className="py-4 px-6 font-bold">{student.predicted_score}%</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                      ${student.performance_level === 'Excellent' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : 
                        student.performance_level === 'Good' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30' : 
                        student.performance_level === 'Needs Improvement' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30'}`}
                    >
                      {student.performance_level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default TeacherDashboard;
