import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Users, Mail, Lock, ArrowRight, BrainCircuit, GraduationCap, Brain } from 'lucide-react';
import { api } from '../services/api';

const Login = ({ role }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const roleConfig = {
    student: {
      icon: <User size={24} />,
      title: 'Student Login',
      redirect: '/student/dashboard',
      bgGradient: 'from-blue-600/20 to-cyan-500/20',
      btnColor: 'bg-blue-600 hover:bg-blue-700',
      iconColor: 'bg-blue-500',
      textColor: 'text-blue-500/80',
      footerText: 'AI Performance Tracker'
    },
    teacher: {
      icon: <GraduationCap size={24} />,
      title: 'Teacher Login',
      redirect: '/teacher/dashboard',
      bgGradient: 'from-purple-600/20 to-pink-500/20',
      btnColor: 'bg-purple-600 hover:bg-purple-700',
      iconColor: 'bg-purple-500',
      textColor: 'text-purple-500/80',
      footerText: 'Secure Analytics System'
    },
    parent: {
      icon: <Users size={24} />,
      title: 'Parent Login',
      redirect: '/parent/dashboard',
      bgGradient: 'from-emerald-600/20 to-teal-500/20',
      btnColor: 'bg-emerald-600 hover:bg-emerald-700',
      iconColor: 'bg-emerald-500',
      textColor: 'text-emerald-500/80',
      footerText: 'Parent Portal Access'
    },
    admin: {
      icon: <Brain size={24} />,
      title: 'Admin Login',
      redirect: '/admin/dashboard',
      bgGradient: 'from-rose-600/20 to-red-500/20',
      btnColor: 'bg-rose-600 hover:bg-rose-700',
      iconColor: 'bg-rose-500',
      textColor: 'text-rose-500/80',
      footerText: 'System Administration'
    }
  };

  const config = roleConfig[role] || roleConfig.student;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.post('/auth/login', { email, password });
      
      // Save JWT token and user info globally
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('role', data.role);
      
      // If logging in through the wrong portal but role is valid, we still force them to their actual role dashboard
      const actualConfig = roleConfig[data.role] || config;
      navigate(actualConfig.redirect);
      
    } catch (err) {
      alert(err.message || 'Login Failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl glass rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
      >
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center text-sm font-medium text-foreground/60 hover:text-primary transition-colors mb-6">
               Back to Home
            </Link>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${config.iconColor}`}>
                {config.icon}
              </div>
              <h2 className="text-3xl font-bold">
                {config.title}
              </h2>
            </div>
            <p className="text-foreground/70">
              Welcome back! Please enter your details.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-foreground/50">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-foreground/50">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-card-border text-primary focus:ring-primary" />
                <span className="font-medium">Remember me</span>
              </label>
              <a href="#" className="font-medium text-primary hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${config.btnColor} disabled:opacity-70`}
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign In {role === 'student' ? '' : <ArrowRight size={18} />}</>
              )}
            </button>
          </form>
          
          {role === 'student' && (
             <p className="mt-8 text-center text-sm font-medium text-foreground/70">
               Don't have an account? <a href="#" className="text-primary hover:underline">Create Student Account</a>
             </p>
          )}
        </div>

        {/* Right Side: Animated Graphic */}
        <div className={`hidden md:flex w-1/2 p-12 items-center justify-center relative overflow-hidden bg-gradient-to-br ${config.bgGradient}`}>
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative z-10 glass p-8 rounded-[40px] border-white/20"
          >
            <BrainCircuit size={160} className={config.textColor} />
            <motion.div 
              className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            >
              <span className="text-2xl">✨</span>
            </motion.div>
          </motion.div>
          
          <div className="absolute bottom-10 left-10 text-xl font-bold opacity-30 text-foreground">
             {config.footerText}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
