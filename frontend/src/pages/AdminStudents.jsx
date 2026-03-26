import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Users } from 'lucide-react';
import { COLORS } from '../utils/mockData';
import { api } from '../services/api';

const AdminStudents = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [students, setStudents] = React.useState([]);

  React.useEffect(() => {
    api.get('/admin/all-data').then(res => setStudents(res.students)).catch(console.error);
  }, []);

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.id.toString().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass p-6 rounded-3xl border border-rose-500/10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 rounded-2xl">
            <Users size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">All Students</h1>
            <p className="text-foreground/70 mt-1">Global view of all registered students</p>
          </div>
        </div>

        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50" size={18} />
          <input 
            type="text" 
            placeholder="Search students..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-slate-900/50 border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all text-sm font-medium"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-black/5 dark:bg-white/5 border-b border-card-border/50">
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Student</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-center">Metrics</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-center">Predicted Score</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Status</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, idx) => (
                <motion.tr 
                  key={student.id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }}
                  className="border-b border-card-border/50 hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                >
                  <td className="py-4 px-6">
                    <div className="font-bold text-base">{student.name}</div>
                    <div className="text-xs text-foreground/50 font-medium">{student.id}</div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="text-sm">
                       <span className="text-foreground/60 mr-2">Study:</span><span className="font-medium">{student.study_hours}h</span>
                    </div>
                    <div className="text-sm mt-1">
                       <span className="text-foreground/60 mr-2">Attn:</span><span className="font-medium">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="inline-flex items-center justify-center font-black text-lg">
                      {student.predicted_score}%
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-black/5 dark:bg-white/10" style={{ color: COLORS[student.performance_level] }}>
                      {student.performance_level}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors tooltip-trigger" title="View details">
                      <Eye size={16} />
                    </button>
                    {/* Admins typically only view or manage higher level overrides here, editing is disabled per req or implied */}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminStudents;
