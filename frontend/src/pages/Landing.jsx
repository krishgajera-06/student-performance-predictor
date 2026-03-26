import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Users, Brain, GraduationCap, TrendingUp, Sparkles } from 'lucide-react';

const Landing = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 max-w-4xl mx-auto mt-20"
      >
        <motion.div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm font-medium text-primary"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Sparkles size={16} />
          <span>Powered by Advanced Machine Learning</span>
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
          Student Performance <br/>
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
            Predictor
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-2xl mx-auto font-light">
          Predict academic performance using AI based on attendance, study habits, and historical data.
        </p>

        {/* Login Options Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl mx-auto">
          {/* Student Login Card */}
          <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/login/student" className="block w-full h-full">
              <div className="h-full glass p-8 rounded-3xl flex flex-col items-center text-center group transition-all duration-300 hover:border-blue-500/50 hover:shadow-blue-500/20">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <User size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Student Portal</h3>
                <p className="text-foreground/70 text-sm">View your predicted grades and study progress.</p>
              </div>
            </Link>
          </motion.div>

          {/* Teacher Login Card */}
          <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/login/teacher" className="block w-full h-full">
              <div className="h-full glass p-8 rounded-3xl flex flex-col items-center text-center group transition-all duration-300 hover:border-purple-500/50 hover:shadow-purple-500/20">
                <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Teacher Portal</h3>
                <p className="text-foreground/70 text-sm">Monitor class performance and access analytics.</p>
              </div>
            </Link>
          </motion.div>

          {/* Parent Login Card */}
          <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/login/parent" className="block w-full h-full">
              <div className="h-full glass p-8 rounded-3xl flex flex-col items-center text-center group transition-all duration-300 hover:border-emerald-500/50 hover:shadow-emerald-500/20">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Parent Portal</h3>
                <p className="text-foreground/70 text-sm">Track your child's academic performance.</p>
              </div>
            </Link>
          </motion.div>

          {/* Admin Login Card */}
          <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/login/admin" className="block w-full h-full">
              <div className="h-full glass p-8 rounded-3xl flex flex-col items-center text-center group transition-all duration-300 hover:border-rose-500/50 hover:shadow-rose-500/20">
                <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Brain size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Admin Portal</h3>
                <p className="text-foreground/70 text-sm">Manage users and global system analytics.</p>
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Feature Highlighting Section */}
      <motion.div 
        className="w-full max-w-5xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 pb-20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="glass p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400"><Brain size={24} /></div>
          <div>
            <h4 className="font-bold text-lg mb-1">AI Powered</h4>
            <p className="text-sm text-foreground/70">Trained on thousands of student records using LightGBM and Random Forests.</p>
          </div>
        </div>
        <div className="glass p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400"><TrendingUp size={24} /></div>
          <div>
            <h4 className="font-bold text-lg mb-1">Deep Analytics</h4>
            <p className="text-sm text-foreground/70">Visualize the exact parameters driving performance with Recharts.</p>
          </div>
        </div>
        <div className="glass p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl text-purple-600 dark:text-purple-400"><GraduationCap size={24} /></div>
          <div>
            <h4 className="font-bold text-lg mb-1">Improved Grades</h4>
            <p className="text-sm text-foreground/70">Identify at-risk students immediately and provide preemptive help.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;
