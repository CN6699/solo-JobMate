import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, BarChart3, Edit, MessageSquare, HelpCircle } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/jd-analysis', label: '岗位JD解读', icon: FileText },
    { path: '/career-planning', label: '求职规划', icon: BarChart3 },
    { path: '/resume-optimization', label: '简历优化', icon: Edit },
    { path: '/mock-interview', label: '模拟面试', icon: MessageSquare },
    { path: '/qna', label: '求职答疑', icon: HelpCircle },
  ];

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-md">
              <FileText size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-800">求职陪跑助手</h1>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;