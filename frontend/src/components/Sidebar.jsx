import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, User, LogOut, ChevronLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = ({ role = 'student', isMobileOpen, setMobileOpen }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  const menuConfig = {
    student: [
      { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/student/dashboard' },
      { icon: <User size={20} />, label: 'Profile', path: '#' }
    ],
    teacher: [
      { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/teacher/dashboard' },
      { icon: <Users size={20} />, label: 'Manage Students', path: '/teacher/manage-students' }
    ],
    parent: [
      { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/parent/dashboard' }
    ],
    admin: [
      { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/admin/dashboard' },
      { icon: <Users size={20} />, label: 'All Students', path: '/admin/students' },
      { icon: <User size={20} />, label: 'System Users', path: '/admin/users' }
    ]
  };

  const titleConfig = {
    student: 'Student Portal',
    teacher: 'Teacher Portal',
    parent: 'Parent Portal',
    admin: 'Admin Portal'
  };

  const menuItems = menuConfig[role] || [];
  const portalTitle = titleConfig[role] || 'Portal';

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 glass transition-transform duration-300 md:translate-x-0 md:static ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {portalTitle}
            </h2>
            <button onClick={() => setMobileOpen(false)} className="md:hidden p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5">
              <ChevronLeft size={24} />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-primary text-white shadow-md' : 'hover:bg-black/5 dark:hover:bg-white/5 text-foreground/80'}`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors mt-auto font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
