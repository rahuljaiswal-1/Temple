import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
     LayoutDashboard,
     Calendar,
     Users,
     FileText,
     Settings,
     Menu,
     X,
     LogOut,
     Building2,
     UserCog,
     BarChart3
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../utils/api';

export default function AdminLayout() {
     const [sidebarOpen, setSidebarOpen] = useState(true);
     const location = useLocation();
     const { user, logout } = useAuthStore();
     const isSuperAdmin = user?.role === 'super_admin';

     const handleLogout = async () => {
          try {
               logout();
               toast.success('Logged out successfully');
          } catch (error) {
               toast.error('Logout failed');
          }
     };

     const menuItems = [
          {
               name: 'Dashboard',
               path: isSuperAdmin ? '/super-admin' : '/admin',
               icon: LayoutDashboard
          },
          {
               name: 'Events',
               path: isSuperAdmin ? '/super-admin/events' : '/admin/events',
               icon: Calendar
          },
          {
               name: 'Bookings',
               path: isSuperAdmin ? '/super-admin/bookings' : '/admin/bookings',
               icon: FileText
          },
          {
               name: 'Temples',
               path: isSuperAdmin ? '/super-admin/temples' : '/admin/temples',
               icon: Building2
          },
          {
               name: 'Reports',
               path: isSuperAdmin ? '/super-admin/reports' : '/admin/reports',
               icon: BarChart3
          },
          ...(isSuperAdmin
               ? [
                    {
                         name: 'Users',
                         path: '/super-admin/users',
                         icon: Users
                    },
                    {
                         name: 'Admins',
                         path: '/super-admin/admins',
                         icon: UserCog
                    },
                    {
                         name: 'Settings',
                         path: '/super-admin/settings',
                         icon: Settings
                    }
               ]
               : [])
     ];

     return (
          <div className="min-h-screen bg-gradient-to-br from-divine-dark via-divine-brown to-divine-dark">
               {/* Mobile Header */}
               <div className="lg:hidden bg-gradient-to-r from-black via-amber-950 to-black shadow-sm border-b-2 border-divine-gold p-4 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-black">
                         {isSuperAdmin ? '👑 Super Admin' : '👤 Admin'} Panel
                    </h1>
                    <button
                         onClick={() => setSidebarOpen(!sidebarOpen)}
                         className="p-2 rounded-lg hover:bg-amber-900 text-divine-gold"
                    >
                         {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
               </div>

               <div className="flex">
                    {/* Sidebar */}
                    <aside
                         className={`${
                              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                         } fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-amber-900/90 to-orange-900/90 backdrop-blur-sm shadow-2xl border-r-2 border-divine-gold/30 transform transition-transform duration-300 ease-in-out lg:translate-x-0`}
                    >
                         <div className="flex flex-col h-full">
                              {/* Logo/Header */}
                              <div className="p-6 border-b-2 border-divine-gold/30">
                                   <h2 className="text-2xl font-bold divine-text">
                                        {isSuperAdmin ? '👑 Super Admin' : '👤 Admin'}
                                   </h2>
                                   <p className="text-sm text-amber-200 mt-1">
                                        {user?.name}
                                   </p>
                              </div>

                              {/* Navigation */}
                              <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                                   {menuItems.map((item) => {
                                        const Icon = item.icon;
                                        const isActive = location.pathname === item.path;
                                        return (
                                             <Link
                                                  key={item.path}
                                                  to={item.path}
                                                  onClick={() => setSidebarOpen(false)}
                                                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                                                       isActive
                                                            ? 'bg-gradient-to-r from-divine-gold to-yellow-600 text-divine-dark shadow-lg'
                                                            : 'text-amber-100 hover:bg-amber-800/50 hover:text-black'
                                                  }`}
                                             >
                                                  <Icon size={20} />
                                                  <span className="font-medium">
                                                       {item.name}
                                                  </span>
                                             </Link>
                                        );
                                   })}
                              </nav>

                              {/* Logout */}
                              <div className="p-4 border-t-2 border-divine-gold/30">
                                   <button
                                        onClick={handleLogout}
                                        className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-red-300 hover:bg-red-900/50 hover:text-red-100 transition-colors"
                                   >
                                        <LogOut size={20} />
                                        <span className="font-medium">Logout</span>
                                   </button>
                              </div>
                         </div>
                    </aside>

                    {/* Overlay for mobile */}
                    {sidebarOpen && (
                         <div
                              className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                              onClick={() => setSidebarOpen(false)}
                         />
                    )}

                    {/* Main Content */}
                    <main className="flex-1 lg:ml-0 p-4 lg:p-8 text-black">
                         <Outlet />
                    </main>
               </div>
          </div>
     );
}

