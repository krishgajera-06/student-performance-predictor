import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Star, Clock, AlertTriangle, CheckCircle2, TrendingUp, BookOpen, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { COLORS } from '../utils/mockData';
import { api } from '../services/api';

const trendData = [
  { month: 'Jan', score: 75 },
  { month: 'Feb', score: 80 },
  { month: 'Mar', score: 85 },
  { month: 'Apr', score: 82 },
  { month: 'May', score: 90 },
  { month: 'Jun', score: 92 },
];

const StudentDashboard = () => {
  const [student, setStudent] = React.useState(null);
  
  React.useEffect(() => {
    api.get('/students/me').then(setStudent).catch(console.error);
  }, []);

  if (!student) {
    return <div className="h-screen flex items-center justify-center font-bold text-xl text-foreground/50">Loading performance data...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          Welcome back, {student.name.split(' ')[0]}!
        </h1>
        <p className="text-foreground/70 mt-2">Here is your academic performance overview.</p>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-3xl flex items-center gap-4 border-l-4 border-blue-500">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
            <Calendar size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground/60">Attendance</p>
            <p className="text-2xl font-bold">{student.attendance}%</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-3xl flex items-center gap-4 border-l-4 border-purple-500">
          <div className="p-4 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl">
            <Clock size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground/60">Study Hours</p>
            <p className="text-2xl font-bold">{student.study_hours}h / day</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-3xl flex items-center gap-4 border-l-4 border-cyan-500">
          <div className="p-4 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-2xl">
            <BookOpen size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground/60">Previous Score</p>
            <p className="text-2xl font-bold">{student.previous_score}%</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Prediction Results (Circular Progress) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center relative overflow-hidden"
        >
          <div className="text-center w-full">
            <h3 className="text-xl font-bold mb-8 text-foreground/80 flex items-center justify-center gap-2">
              <Brain className="text-blue-500" /> AI Predicted Score
            </h3>
            
            {/* Circular Progress */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="128" cy="128" r="110" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="16" fill="transparent" />
                <motion.circle
                  cx="128" cy="128" r="110"
                  stroke={COLORS[student.performance_level]}
                  strokeWidth="16" fill="transparent"
                  strokeDasharray={2 * Math.PI * 110}
                  initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 110 * (1 - student.predicted_score / 100) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                  className="text-6xl font-black bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent"
                >
                  {student.predicted_score}%
                </motion.span>
                <span className="text-sm font-medium text-foreground/60 uppercase tracking-widest mt-1">Predicted</span>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-lg font-bold shadow-lg`}
              style={{ backgroundColor: `${COLORS[student.performance_level]}20`, color: COLORS[student.performance_level] }}
            >
              {student.performance_level === 'Excellent' ? <CheckCircle2 /> : student.performance_level === 'Good' ? <Star /> : <AlertTriangle />}
              {student.performance_level}
            </motion.div>
          </div>
        </motion.div>

        {/* Performance Trend Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="glass p-8 rounded-3xl shadow-xl lg:col-span-2 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-blue-500" /> Performance Trend
            </h3>
          </div>
          
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.2} />
                <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} domain={[0, 100]} />
                <RechartsTooltip cursor={{stroke: 'rgba(59, 130, 246, 0.2)', strokeWidth: 2}} contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.9)', color: 'white', borderRadius: '12px', border: 'none'}} />
                <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={4} activeDot={{ r: 8, fill: '#3b82f6', stroke: 'white', strokeWidth: 2 }} className="drop-shadow-md" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentDashboard;
