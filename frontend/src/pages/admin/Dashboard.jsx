import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { Calendar, Users, DollarSign, FileText, Building2, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function Dashboard() {
     const { user } = useAuthStore();
     const [stats, setStats] = useState({
          totalBookings: 0,
          totalRevenue: 0,
          pendingApprovals: 0,
          todayEvents: 0,
          totalEvents: 0,
          totalTemples: 0,
          confirmedBookings: 0,
          monthlyRevenue: 0
     });
     const [recentBookings, setRecentBookings] = useState([]);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          fetchStats();
     }, []);

     const fetchStats = async () => {
          try {
               setLoading(true);
               const [bookings, payments, events, temples] = await Promise.all([
                    api.get('/bookings'),
                    api.get('/reports/payments'),
                    api.get('/events'),
                    api.get('/temples')
               ]);

               const today = new Date();
               today.setHours(0, 0, 0, 0);
               const todayEvents = events.data.filter(
                    (e) => new Date(e.date).toDateString() === today.toDateString()
               );

               const thisMonth = new Date();
               thisMonth.setDate(1);
               thisMonth.setHours(0, 0, 0, 0);
               const monthlyPayments = payments.data.payments?.filter(
                    (p) => new Date(p.createdAt) >= thisMonth
               ) || [];
               const monthlyRevenue = monthlyPayments.reduce((sum, p) => sum + (p.amount || 0), 0);

               setStats({
                    totalBookings: bookings.data.length,
                    totalRevenue: payments.data.totalAmount || 0,
                    pendingApprovals: bookings.data.filter(b => b.approvalStatus === 'pending').length,
                    todayEvents: todayEvents.length,
                    totalEvents: events.data.length,
                    totalTemples: temples.data.length,
                    confirmedBookings: bookings.data.filter(b => b.status === 'confirmed').length,
                    monthlyRevenue
               });

               setRecentBookings(bookings.data.slice(0, 5));
          } catch (error) {
               console.error('Failed to fetch stats:', error);
          } finally {
               setLoading(false);
          }
     };

     if (loading) {
          return (
               <div className="flex items-center justify-center h-64">
                    <div className="text-gray-500">Loading...</div>
               </div>
          );
     }

     return (
          <div>
               <div className="mb-6">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <p className="text-gray-600 mt-2">Welcome back, {user?.name}</p>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <Calendar className="w-8 h-8 text-primary" />
                              <TrendingUp className="w-4 h-4 text-green-600" />
                         </div>
                         <div className="text-2xl font-bold">{stats.totalBookings}</div>
                         <div className="text-gray-600">Total Bookings</div>
                         <div className="text-sm text-gray-500 mt-1">
                              {stats.confirmedBookings} confirmed
                         </div>
                    </div>

                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <DollarSign className="w-8 h-8 text-green-600" />
                              <TrendingUp className="w-4 h-4 text-green-600" />
                         </div>
                         <div className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
                         <div className="text-gray-600">Total Revenue</div>
                         <div className="text-sm text-gray-500 mt-1">
                              ₹{stats.monthlyRevenue.toLocaleString()} this month
                         </div>
                    </div>

                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <Clock className="w-8 h-8 text-yellow-600" />
                         </div>
                         <div className="text-2xl font-bold">{stats.pendingApprovals}</div>
                         <div className="text-gray-600">Pending Approvals</div>
                         <div className="text-sm text-gray-500 mt-1">Requires action</div>
                    </div>

                    <div className="card">
                         <div className="flex items-center justify-between mb-2">
                              <FileText className="w-8 h-8 text-blue-600" />
                         </div>
                         <div className="text-2xl font-bold">{stats.todayEvents}</div>
                         <div className="text-gray-600">Today's Events</div>
                         <div className="text-sm text-gray-500 mt-1">
                              {stats.totalEvents} total events
                         </div>
                    </div>
               </div>

               <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="card">
                         <div className="flex items-center space-x-3 mb-4">
                              <Building2 className="w-6 h-6 text-primary" />
                              <h3 className="text-xl font-bold">Temples</h3>
                         </div>
                         <div className="text-3xl font-bold mb-2">{stats.totalTemples}</div>
                         <p className="text-gray-600">Active temples</p>
                         <Link
                              to={user?.role === 'super_admin' ? '/super-admin/temples' : '/admin/temples'}
                              className="text-primary hover:underline mt-4 inline-block"
                         >
                              Manage Temples →
                         </Link>
                    </div>

                    <div className="card">
                         <div className="flex items-center space-x-3 mb-4">
                              <CheckCircle className="w-6 h-6 text-green-600" />
                              <h3 className="text-xl font-bold">Quick Actions</h3>
                         </div>
                         <div className="space-y-2">
                              <Link
                                   to={user?.role === 'super_admin' ? '/super-admin/events' : '/admin/events'}
                                   className="block text-primary hover:underline"
                              >
                                   Create New Event
                              </Link>
                              <Link
                                   to={user?.role === 'super_admin' ? '/super-admin/bookings' : '/admin/bookings'}
                                   className="block text-primary hover:underline"
                              >
                                   View All Bookings
                              </Link>
                              <Link
                                   to={user?.role === 'super_admin' ? '/super-admin/reports' : '/admin/reports'}
                                   className="block text-primary hover:underline"
                              >
                                   Generate Reports
                              </Link>
                         </div>
                    </div>
               </div>

               {recentBookings.length > 0 && (
                    <div className="card">
                         <h3 className="text-xl font-bold mb-4">Recent Bookings</h3>
                         <div className="space-y-3">
                              {recentBookings.map((booking) => (
                                   <div
                                        key={booking._id}
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                   >
                                        <div>
                                             <p className="font-medium">
                                                  {booking.event?.title || 'Event'}
                                             </p>
                                             <p className="text-sm text-gray-600">
                                                  {booking.user?.name} • {booking.attendees} attendees
                                             </p>
                                        </div>
                                        <div className="text-right">
                                             <p className="font-medium">₹{booking.amount}</p>
                                             <span
                                                  className={`text-xs px-2 py-1 rounded ${
                                                       booking.approvalStatus === 'approved'
                                                            ? 'bg-green-100 text-green-800'
                                                            : booking.approvalStatus === 'pending'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : 'bg-red-100 text-red-800'
                                                  }`}
                                             >
                                                  {booking.approvalStatus}
                                             </span>
                                        </div>
                                   </div>
                              ))}
                         </div>
                    </div>
               )}
          </div>
     );
}
