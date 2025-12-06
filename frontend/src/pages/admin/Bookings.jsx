import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';

export default function AdminBookings() {
     const [bookings, setBookings] = useState([]);

     useEffect(() => {
          fetchBookings();
     }, []);

     const fetchBookings = async () => {
          const { data } = await api.get('/bookings');
          setBookings(data);
     };

     const handleApproval = async (id, status) => {
          try {
               await api.put(`/bookings/${id}/approve`, { approvalStatus: status });
               toast.success(`Booking ${status}`);
               fetchBookings();
          } catch (error) {
               toast.error('Failed to update booking');
          }
     };

     return (
          <div>
               <h1 className="text-3xl font-bold mb-6">Manage Bookings</h1>

               <div className="space-y-4">
                    {bookings.map((booking) => (
                         <div key={booking._id} className="card">
                              <div className="flex justify-between items-start">
                                   <div>
                                        <h3 className="text-xl font-bold">{booking.event?.title}</h3>
                                        <p className="text-gray-600">{booking.user?.name} - {booking.user?.email}</p>
                                        <p className="text-sm">Attendees: {booking.attendees} | Amount: ₹{booking.amount}</p>
                                   </div>
                                   {booking.approvalStatus === 'pending' && (
                                        <div className="space-x-2">
                                             <button
                                                  onClick={() => handleApproval(booking._id, 'approved')}
                                                  className="btn-primary"
                                             >
                                                  Approve
                                             </button>
                                             <button
                                                  onClick={() => handleApproval(booking._id, 'rejected')}
                                                  className="btn-secondary"
                                             >
                                                  Reject
                                             </button>
                                        </div>
                                   )}
                              </div>
                         </div>
                    ))}
               </div>
          </div>
     );
}
