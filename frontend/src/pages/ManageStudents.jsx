import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Download, Edit2, Trash2, Eye, X, BrainCircuit, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { api } from '../services/api';

const COLORS = {
  'Excellent': '#10b981',
  'Good': '#3b82f6',
  'Average': '#f59e0b',
  'Needs Improvement': '#ef4444'
};

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // New Student Form State
  const [formData, setFormData] = useState({
    name: '', studyHours: 4, attendance: 80, previousScore: 70, participation: 'Medium'
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const data = await api.get('/students');
      setStudents(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      // 1. Get Prediction
      const predictionResponse = await api.post('/predict', formData);
      
      // 2. Save Student
      const newStudentData = {
        ...formData,
        predicted_score: predictionResponse.predicted_score,
        performance_level: predictionResponse.performance
      };
      
      const res = await api.post('/students', newStudentData);
      setStudents([...students, res.student]);
      setIsModalOpen(false);
      setFormData({ name: '', studyHours: 4, attendance: 80, previousScore: 70, participation: 'Medium' });
    } catch(err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this student?")) return;
    try {
      await api.delete(`/students/${id}`);
      setStudents(students.filter(s => s.id !== id));
    } catch(err) {
      alert(err.message);
    }
  };

  // Filtered students for table
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Derived Statistics for Recharts
  const pieData = useMemo(() => {
    const counts = students.reduce((acc, curr) => {
      acc[curr.performance_level] = (acc[curr.performance_level] || 0) + 1;
      return acc;
    }, {});
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [students]);

  const barData = useMemo(() => {
    return students.map(s => ({
      name: s.name.split(' ')[0], // First name only for chart fitting
      score: s.predicted_score
    })).sort((a,b) => b.score - a.score); // Sort highest to lowest
  }, [students]);

  const lineData = useMemo(() => {
    return students.map(s => ({
      name: s.name.split(' ')[0],
      studyHours: s.studyHours,
      score: s.predictedScore
    })).sort((a,b) => a.studyHours - b.studyHours); // Sort by study hours ascending
  }, [students]);


  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      
      {/* 1. Header & Action Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass p-6 rounded-3xl"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-2xl">
            <Users size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Manage Students</h1>
            <p className="text-foreground/70 mt-1">View and manage student prediction records</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-slate-900/50 border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm font-medium"
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2 border border-card-border bg-white/50 dark:bg-slate-800/50 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl text-sm font-medium transition-colors">
            <Download size={18} /> Export
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-purple-500/20"
          >
            <Plus size={18} /> Add Student
          </button>
        </div>
      </motion.div>

      {/* 2. Analytics Section */}
      {students.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-3xl lg:col-span-2">
            <h3 className="text-lg font-bold mb-4">Predicted Scores Overview</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.2} />
                  <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{fill: 'rgba(139, 92, 246, 0.1)'}} contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.9)', color: 'white', borderRadius: '12px', border: 'none'}} />
                  <Bar dataKey="score" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-3xl">
            <h3 className="text-lg font-bold mb-4">Categories</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{backgroundColor: 'rgba(15, 23, 42, 0.9)', color: 'white', borderRadius: '12px', border: 'none'}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      )}

      {/* 3. Interactive Data Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          {filteredStudents.length > 0 ? (
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-black/5 dark:bg-white/5 border-b border-card-border/50">
                  <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Student Details</th>
                  <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-center">Metrics</th>
                  <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-center">Predicted Score</th>
                  <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Performance</th>
                  <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredStudents.map((student, idx) => (
                    <motion.tr 
                      key={student.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="border-b border-card-border/50 hover:bg-black/5 dark:hover:bg-white/5 transition-colors group cursor-default"
                    >
                      <td className="py-4 px-6">
                        <div className="font-bold text-base">{student.name}</div>
                        <div className="text-xs text-foreground/50 font-medium">{student.id}</div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="text-sm">
                           <span className="text-foreground/60 mr-2">Study:</span><span className="font-medium">{student.studyHours}h</span>
                        </div>
                        <div className="text-sm mt-1">
                           <span className="text-foreground/60 mr-2">Attn:</span><span className="font-medium">{student.attendance}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full font-black text-lg border-2
                          ${student.predicted_score >= 85 ? 'border-green-500 text-green-600 dark:text-green-400' : 
                            student.predicted_score >= 70 ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 
                            student.predicted_score >= 50 ? 'border-yellow-500 text-yellow-600 dark:text-yellow-400' : 
                            'border-red-500 text-red-600 dark:text-red-400'}`}
                        >
                          {student.predicted_score}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-black/5 dark:bg-white/10" style={{ color: COLORS[student.performance_level] }}>
                          {student.performance_level}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                          <button className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors tooltip-trigger" title="View details">
                            <Eye size={16} />
                          </button>
                          <button className="p-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors" title="Edit">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDelete(student.id)} className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          ) : (
            /* 4. Empty State */
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Users size={40} className="text-foreground/30" />
              </div>
              <h3 className="text-xl font-bold mb-2">No students found</h3>
              <p className="text-foreground/60 max-w-sm">
                {searchTerm ? `No records matching "${searchTerm}"` : "No students added yet. Click 'Add Student' to create your first prediction record."}
              </p>
              {!searchTerm && (
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-medium transition-all"
                >
                  Add Your First Student
                </button>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* 5. Add Student Modal (Framer Motion) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden border border-white/20 dark:border-white/10"
            >
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-xl">
                      <BrainCircuit size={24} />
                    </div>
                    <h2 className="text-2xl font-bold">New Prediction Record</h2>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddStudent} className="space-y-6">
                  <div>
                    <label className="text-sm font-medium block mb-2">Student Name</label>
                    <input 
                      type="text" required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-black/5 dark:bg-white/5 border border-transparent focus:border-purple-500 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 transition-all font-medium"
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-medium">
                        <span>Study Hrs/Day</span>
                        <span className="text-purple-600 dark:text-purple-400">{formData.studyHours}h</span>
                      </label>
                      <input 
                        type="range" min="0" max="15" step="0.5" value={formData.studyHours}
                        onChange={e => setFormData({...formData, studyHours: parseFloat(e.target.value)})}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-medium">
                        <span>Attendance %</span>
                        <span className="text-purple-600 dark:text-purple-400">{formData.attendance}%</span>
                      </label>
                      <input 
                        type="range" min="0" max="100" step="1" value={formData.attendance}
                        onChange={e => setFormData({...formData, attendance: parseFloat(e.target.value)})}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-medium">
                        <span>Previous Score</span>
                        <span className="text-purple-600 dark:text-purple-400">{formData.previousScore}%</span>
                      </label>
                      <input 
                        type="range" min="0" max="100" step="1" value={formData.previousScore}
                        onChange={e => setFormData({...formData, previousScore: parseFloat(e.target.value)})}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium block">Participation Level</label>
                    <div className="flex gap-4">
                      {['Low', 'Medium', 'High'].map(level => (
                        <label key={level} className={`flex-1 flex justify-center py-3 rounded-xl border cursor-pointer transition-colors ${formData.participation === level ? 'bg-purple-50 dark:bg-purple-900/30 border-purple-500 text-purple-700 dark:text-purple-300' : 'bg-black/5 dark:bg-white/5 border-transparent hover:bg-black/10 dark:hover:bg-white/10'}`}>
                          <input 
                            type="radio" name="participation" value={level} checked={formData.participation === level}
                            onChange={e => setFormData({...formData, participation: e.target.value})}
                            className="hidden" 
                          />
                          <span className="font-medium text-sm">{level}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 flex gap-4">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 font-bold transition-colors">
                      Cancel
                    </button>
                    <button type="submit" className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-bold transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2">
                      <Plus size={20} /> Generate Prediction
                    </button>
                  </div>
                </form>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ManageStudents;
