import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Download, Trash2 } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

export default function Reports() {
     const { isSuperAdmin } = useAuthStore();
     const [bookings, setBookings] = useState([]);
     const [payments, setPayments] = useState([]);
     const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
     const [selectedDate, setSelectedDate] = useState('');
     const [viewMode, setViewMode] = useState('range'); // 'range' or 'single'

     useEffect(() => {
          fetchReports();
     }, [dateRange, selectedDate]);

     const fetchReports = async () => {
          let params = {};
          
          if (viewMode === 'single' && selectedDate) {
               // For single date, set both start and end to the same date
               params = { startDate: selectedDate, endDate: selectedDate };
          } else {
               params = dateRange;
          }
          
          const [bookingsData, paymentsData] = await Promise.all([
               api.get('/reports/bookings', { params }),
               api.get('/reports/payments', { params })
          ]);
          setBookings(bookingsData.data);
          setPayments(paymentsData.data);
     };

     const exportBookings = async () => {
          try {
               let query = {};
               if (viewMode === 'single' && selectedDate) {
                    query = { startDate: selectedDate, endDate: selectedDate };
               } else {
                    query = dateRange;
               }
               
               const response = await api.post('/reports/export/bookings', { query }, { 
                    responseType: 'blob' 
               });
               
               // Create blob and download
               const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
               const link = document.createElement('a');
               const url = URL.createObjectURL(blob);
               
               link.setAttribute('href', url);
               link.setAttribute('download', `booking_summary_${new Date().toISOString().split('T')[0]}.csv`);
               link.style.visibility = 'hidden';
               
               document.body.appendChild(link);
               link.click();
               document.body.removeChild(link);
               
               // Clean up
               URL.revokeObjectURL(url);
          } catch (error) {
               console.error('Export failed:', error);
               alert('Failed to export CSV. Please try again.');
          }
     };

     const exportPayments = async () => {
          try {
               let query = {};
               if (viewMode === 'single' && selectedDate) {
                    query = { startDate: selectedDate, endDate: selectedDate };
               } else {
                    query = dateRange;
               }
               
               const response = await api.post('/reports/export/payments', { query }, { 
                    responseType: 'blob' 
               });
               
               // Create blob and download
               const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
               const link = document.createElement('a');
               const url = URL.createObjectURL(blob);
               
               const dateStr = viewMode === 'single' && selectedDate 
                    ? selectedDate 
                    : new Date().toISOString().split('T')[0];
               
               link.setAttribute('href', url);
               link.setAttribute('download', `payments_${dateStr}.csv`);
               link.style.visibility = 'hidden';
               
               document.body.appendChild(link);
               link.click();
               document.body.removeChild(link);
               
               // Clean up
               URL.revokeObjectURL(url);
          } catch (error) {
               console.error('Export failed:', error);
               alert('Failed to export CSV. Please try again.');
          }
     };

     const handleDeletePayment = async (paymentId) => {
          if (!window.confirm('क्या आप वाकई इस payment को delete करना चाहते हैं? Are you sure you want to delete this payment?')) {
               return;
          }

          try {
               await api.delete(`/payments/${paymentId}`);
               toast.success('Payment deleted successfully');
               fetchReports(); // Refresh the list
          } catch (error) {
               toast.error(error.response?.data?.message || 'Failed to delete payment');
          }
     };

     const handleDeleteBooking = async (bookingId) => {
          if (!window.confirm('क्या आप वाकई इस booking को delete करना चाहते हैं? Are you sure you want to delete this booking?')) {
               return;
          }

          try {
               await api.delete(`/bookings/${bookingId}`);
               toast.success('Booking deleted successfully');
               fetchReports(); // Refresh the list
          } catch (error) {
               toast.error(error.response?.data?.message || 'Failed to delete booking');
          }
     };

     return (
          <div>
               <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

               <div className="card mb-6">
                    <h2 className="text-xl font-bold mb-4">Filter by Date</h2>
                    
                    {/* View Mode Toggle */}
                    <div className="mb-4 flex gap-4">
                         <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                   type="radio"
                                   name="viewMode"
                                   value="range"
                                   checked={viewMode === 'range'}
                                   onChange={(e) => {
                                        setViewMode(e.target.value);
                                        setSelectedDate('');
                                   }}
                                   className="w-4 h-4"
                              />
                              <span>Date Range</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                   type="radio"
                                   name="viewMode"
                                   value="single"
                                   checked={viewMode === 'single'}
                                   onChange={(e) => {
                                        setViewMode(e.target.value);
                                        setDateRange({ startDate: '', endDate: '' });
                                   }}
                                   className="w-4 h-4"
                              />
                              <span>Single Date</span>
                         </label>
                    </div>

                    {/* Date Inputs */}
                    {viewMode === 'range' ? (
                         <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                   <label className="block text-sm font-medium mb-2">Start Date</label>
                                   <input
                                        type="date"
                                        className="w-full px-4 py-2 border rounded-lg"
                                        value={dateRange.startDate}
                                        onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
                                   />
                              </div>
                              <div>
                                   <label className="block text-sm font-medium mb-2">End Date</label>
                                   <input
                                        type="date"
                                        className="w-full px-4 py-2 border rounded-lg"
                                        value={dateRange.endDate}
                                        onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                                   />
                              </div>
                         </div>
                    ) : (
                         <div>
                              <label className="block text-sm font-medium mb-2">Select Date</label>
                              <input
                                   type="date"
                                   className="w-full md:w-auto px-4 py-2 border rounded-lg"
                                   value={selectedDate}
                                   onChange={(e) => setSelectedDate(e.target.value)}
                              />
                         </div>
                    )}
               </div>

               <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="card">
                         <h3 className="text-xl font-bold mb-2">Bookings Summary</h3>
                         <div className="text-3xl font-bold text-primary">{bookings.total}</div>
                         <div className="text-gray-600">Total Bookings</div>
                         <div className="text-2xl font-bold mt-2">₹{bookings.totalAmount}</div>
                         <button onClick={exportBookings} className="btn-primary mt-4 flex items-center gap-2">
                              <Download size={16} />
                              Export Booking Summary CSV
                         </button>
                    </div>

                    <div className="card">
                         <h3 className="text-xl font-bold mb-2">Payments Summary</h3>
                         <div className="text-3xl font-bold text-green-600">{payments.total || 0}</div>
                         <div className="text-gray-600">Total Payments</div>
                         <div className="text-2xl font-bold mt-2">₹{payments.totalAmount || 0}</div>
                         <button onClick={exportPayments} className="btn-primary mt-4 flex items-center gap-2">
                              <Download size={16} />
                              Export CSV
                         </button>
                    </div>
               </div>

               {/* Payments List - Sorted by Date */}
               {payments.payments && payments.payments.length > 0 && (
                    <div className="card mt-6">
                         <h3 className="text-xl font-bold mb-4">Recent Payments (Sorted by Date)</h3>
                         <div className="overflow-x-auto">
                              <table className="w-full border-collapse">
                                   <thead>
                                        <tr className="bg-gray-100 border-b">
                                             <th className="px-4 py-2 text-left">Date</th>
                                             <th className="px-4 py-2 text-left">Temple</th>
                                             <th className="px-4 py-2 text-left">Amount</th>
                                             <th className="px-4 py-2 text-left">Status</th>
                                             {payments.payments.some(p => p.donation) && (
                                                  <>
                                                       <th className="px-4 py-2 text-left">Donor Name</th>
                                                       <th className="px-4 py-2 text-left">Donor Email</th>
                                                       <th className="px-4 py-2 text-left">Donor Phone</th>
                                                  </>
                                             )}
                                             {isSuperAdmin() && (
                                                  <th className="px-4 py-2 text-left">Actions</th>
                                             )}
                                        </tr>
                                   </thead>
                                   <tbody>
                                        {payments.payments.map((payment) => (
                                             <tr key={payment._id} className="border-b hover:bg-gray-50">
                                                  <td className="px-4 py-2">
                                                       {new Date(payment.createdAt).toLocaleString('en-IN', {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                       })}
                                                  </td>
                                                  <td className="px-4 py-2">{payment.temple?.name || 'N/A'}</td>
                                                  <td className="px-4 py-2 font-semibold">₹{payment.amount}</td>
                                                  <td className="px-4 py-2">
                                                       <span className={`px-2 py-1 rounded text-xs ${
                                                            payment.status === 'captured' ? 'bg-green-100 text-green-800' :
                                                            payment.status === 'failed' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                       }`}>
                                                            {payment.status}
                                                       </span>
                                                  </td>
                                                  {payment.donation && (
                                                       <>
                                                            <td className="px-4 py-2">{payment.donation.donorName || 'N/A'}</td>
                                                            <td className="px-4 py-2">{payment.donation.email || 'N/A'}</td>
                                                            <td className="px-4 py-2">{payment.donation.phone || 'N/A'}</td>
                                                       </>
                                                  )}
                                                  {!payment.donation && (
                                                       <>
                                                            <td className="px-4 py-2 text-gray-400">-</td>
                                                            <td className="px-4 py-2 text-gray-400">-</td>
                                                            <td className="px-4 py-2 text-gray-400">-</td>
                                                       </>
                                                  )}
                                                  {isSuperAdmin() && (
                                                       <td className="px-4 py-2">
                                                            <button
                                                                 onClick={() => handleDeletePayment(payment._id)}
                                                                 className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition"
                                                                 title="Delete Payment"
                                                            >
                                                                 <Trash2 size={18} />
                                                            </button>
                                                       </td>
                                                  )}
                                             </tr>
                                        ))}
                                   </tbody>
                              </table>
                         </div>
                    </div>
               )}

               {/* Bookings List */}
               {bookings.bookings && bookings.bookings.length > 0 && (
                    <div className="card mt-6">
                         <h3 className="text-xl font-bold mb-4">Bookings (Sorted by Date)</h3>
                         <div className="overflow-x-auto">
                              <table className="w-full border-collapse">
                                   <thead>
                                        <tr className="bg-gray-100 border-b">
                                             <th className="px-4 py-2 text-left">Date</th>
                                             <th className="px-4 py-2 text-left">User</th>
                                             <th className="px-4 py-2 text-left">Temple</th>
                                             <th className="px-4 py-2 text-left">Event</th>
                                             <th className="px-4 py-2 text-left">Amount</th>
                                             <th className="px-4 py-2 text-left">Status</th>
                                             {isSuperAdmin() && (
                                                  <th className="px-4 py-2 text-left">Actions</th>
                                             )}
                                        </tr>
                                   </thead>
                                   <tbody>
                                        {bookings.bookings.map((booking) => (
                                             <tr key={booking._id} className="border-b hover:bg-gray-50">
                                                  <td className="px-4 py-2">
                                                       {new Date(booking.createdAt).toLocaleString('en-IN', {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                       })}
                                                  </td>
                                                  <td className="px-4 py-2">{booking.user?.name || 'N/A'}</td>
                                                  <td className="px-4 py-2">{booking.temple?.name || 'N/A'}</td>
                                                  <td className="px-4 py-2">{booking.event?.title || 'N/A'}</td>
                                                  <td className="px-4 py-2 font-semibold">₹{booking.amount}</td>
                                                  <td className="px-4 py-2">
                                                       <span className={`px-2 py-1 rounded text-xs ${
                                                            booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                            booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                       }`}>
                                                            {booking.status}
                                                       </span>
                                                  </td>
                                                  {isSuperAdmin() && (
                                                       <td className="px-4 py-2">
                                                            <button
                                                                 onClick={() => handleDeleteBooking(booking._id)}
                                                                 className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition"
                                                                 title="Delete Booking"
                                                            >
                                                                 <Trash2 size={18} />
                                                            </button>
                                                       </td>
                                                  )}
                                             </tr>
                                        ))}
                                   </tbody>
                              </table>
                         </div>
                    </div>
               )}
          </div>
     );
}
