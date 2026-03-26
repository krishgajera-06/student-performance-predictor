import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, User, Shield, GraduationCap, Users as UsersIcon, Edit2, Trash2 } from 'lucide-react';
import { api } from '../services/api';

const RoleIcon = ({ role }) => {
  if (role === 'admin') return <Shield size={16} className="text-rose-500" />;
  if (role === 'teacher') return <GraduationCap size={16} className="text-purple-500" />;
  if (role === 'parent') return <UsersIcon size={16} className="text-emerald-500" />;
  return <User size={16} className="text-blue-500" />;
};

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [users, setUsers] = React.useState([]);

  React.useEffect(() => {
    api.get('/admin/all-data').then(res => setUsers(res.users)).catch(console.error);
  }, []);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass p-6 rounded-3xl border border-rose-500/10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 rounded-2xl">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Manage Users</h1>
            <p className="text-foreground/70 mt-1">System accounts and authentication</p>
          </div>
        </div>

        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50" size={18} />
          <input 
            type="text" 
            placeholder="Search users..." 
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
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70">User Info</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Role</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Last Login</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70">Status</th>
                <th className="py-5 px-6 font-semibold text-sm text-foreground/70 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, idx) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }}
                  className="border-b border-card-border/50 hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                >
                  <td className="py-4 px-6">
                    <div className="font-bold text-base">{user.name}</div>
                    <div className="text-xs text-foreground/50 font-medium">{user.email}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                       <RoleIcon role={user.role} />
                       <span className="capitalize font-medium">{user.role}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-foreground/70">
                      Active Now
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-black/5 dark:bg-white/10 text-green-500`}>
                      Active
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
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

export default AdminUsers;
