import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Settings as SettingsIcon, Database, Shield, BarChart3 } from 'lucide-react';

export default function SuperAdminSettings() {
     const [stats, setStats] = useState(null);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          fetchStats();
     }, []);

     const fetchStats = async () => {
          try {
               const [userStats, bookings, payments] = await Promise.all([
                    api.get('/users/stats/overview'),
                    api.get('/reports/bookings'),
                    api.get('/reports/payments')
               ]);

               setStats({
                    users: userStats.data,
                    bookings: bookings.data,
                    payments: payments.data
               });
          } catch (error) {
               toast.error('Failed to fetch statistics');
          } finally {
               setLoading(false);
          }
     };

     if (loading) {
          return <div className="text-center py-8">Loading...</div>;
     }

     return (
          <div>
               <div className="mb-6">
                    <h1 className="text-3xl font-bold">System Settings</h1>
                    <p className="text-gray-600 mt-2">Overview and system statistics</p>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <Database className="w-8 h-8 text-blue-600" />
                         </div>
                         <div className="text-2xl font-bold">
                              {stats?.users?.totalUsers || 0}
                         </div>
                         <div className="text-gray-600">Total Users</div>
                         <div className="text-sm text-gray-500 mt-1">
                              {stats?.users?.activeUsers || 0} active
                         </div>
                    </div>

                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <Shield className="w-8 h-8 text-yellow-600" />
                         </div>
                         <div className="text-2xl font-bold">
                              {stats?.users?.admins || 0}
                         </div>
                         <div className="text-gray-600">Admin Users</div>
                         <div className="text-sm text-gray-500 mt-1">
                              {stats?.users?.superAdmins || 0} super admins
                         </div>
                    </div>

                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <BarChart3 className="w-8 h-8 text-green-600" />
                         </div>
                         <div className="text-2xl font-bold">
                              {stats?.bookings?.total || 0}
                         </div>
                         <div className="text-gray-600">Total Bookings</div>
                         <div className="text-sm text-gray-500 mt-1">
                              ₹{stats?.bookings?.totalAmount?.toLocaleString() || 0}
                         </div>
                    </div>

                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <SettingsIcon className="w-8 h-8 text-purple-600" />
                         </div>
                         <div className="text-2xl font-bold">
                              {stats?.payments?.total || 0}
                         </div>
                         <div className="text-gray-600">Total Payments</div>
                         <div className="text-sm text-gray-500 mt-1">
                              ₹{stats?.payments?.totalAmount?.toLocaleString() || 0}
                         </div>
                    </div>
               </div>

               <div className="grid md:grid-cols-2 gap-6">
                    <div className="card">
                         <h3 className="text-xl font-bold mb-4">User Statistics</h3>
                         <div className="space-y-3">
                              <div className="flex justify-between">
                                   <span className="text-gray-600">Regular Users</span>
                                   <span className="font-bold">
                                        {stats?.users?.regularUsers || 0}
                                   </span>
                              </div>
                              <div className="flex justify-between">
                                   <span className="text-gray-600">Admin Users</span>
                                   <span className="font-bold">{stats?.users?.admins || 0}</span>
                              </div>
                              <div className="flex justify-between">
                                   <span className="text-gray-600">Super Admins</span>
                                   <span className="font-bold">
                                        {stats?.users?.superAdmins || 0}
                                   </span>
                              </div>
                              <div className="flex justify-between pt-3 border-t">
                                   <span className="text-gray-600">Inactive Users</span>
                                   <span className="font-bold text-red-600">
                                        {stats?.users?.inactiveUsers || 0}
                                   </span>
                              </div>
                         </div>
                    </div>

                    <div className="card">
                         <h3 className="text-xl font-bold mb-4">System Information</h3>
                         <div className="space-y-3">
                              <div className="flex justify-between">
                                   <span className="text-gray-600">Environment</span>
                                   <span className="font-bold">
                                        {import.meta.env.MODE || 'development'}
                                   </span>
                              </div>
                              <div className="flex justify-between">
                                   <span className="text-gray-600">API Status</span>
                                   <span className="font-bold text-green-600">Online</span>
                              </div>
                              <div className="flex justify-between">
                                   <span className="text-gray-600">Database</span>
                                   <span className="font-bold text-green-600">Connected</span>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
}

