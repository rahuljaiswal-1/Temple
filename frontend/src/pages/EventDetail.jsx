import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { useAuthStore } from '../store/authStore';

export default function EventDetail() {
     const { id } = useParams();
     const navigate = useNavigate();
     const { t, i18n } = useTranslation();
     const { user } = useAuthStore();
     const [event, setEvent] = useState(null);
     const [attendees, setAttendees] = useState(1);
     const [foodCount, setFoodCount] = useState(0);

     useEffect(() => {
          fetchEvent();
     }, [id]);

     const fetchEvent = async () => {
          const { data } = await api.get(`/events/${id}`);
          setEvent(data);
     };

     const loadRazorpayScript = () => {
          return new Promise((resolve) => {
               const script = document.createElement('script');
               script.src = 'https://checkout.razorpay.com/v1/checkout.js';
               script.onload = () => resolve(true);
               script.onerror = () => resolve(false);
               document.body.appendChild(script);
          });
     };

     const handleBooking = async () => {
          if (!user) {
               toast.error('Please login to book');
               navigate('/login');
               return;
          }

          const scriptLoaded = await loadRazorpayScript();
          if (!scriptLoaded) {
               toast.error('Could not load payment gateway. Please retry.');
               return;
          }

          try {
               const { data: booking } = await api.post('/bookings', {
                    event: id,
                    attendees,
                    foodCount: event.foodCount ? foodCount : 0
               });

               const { data: order } = await api.post('/payments/create-order', {
                    bookingId: booking._id,
                    amount: booking.amount,
                    templeId: event.temple._id
               });

               const options = {
                    key: order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
                    amount: order.amount,
                    currency: order.currency || 'INR',
                    name: event.temple.name,
                    description: event.title,
                    order_id: order.orderId,
                    method: {
                         upi: true,
                         card: true,
                         netbanking: true,
                         wallet: true,
                    },
                    handler: async (response) => {
                         await api.post('/payments/verify', response);
                         toast.success('Booking confirmed!');
                         // Navigate to bookings page with the booking ID to show details
                         navigate('/bookings', { state: { showDetails: true, bookingId: booking._id } });
                    },
                    modal: {
                         ondismiss: () => toast.error('Payment cancelled'),
                    },
                    prefill: {
                         name: user?.name,
                         email: user?.email,
                         contact: user?.phone,
                    }
               };

               const rzp = new window.Razorpay(options);
               rzp.open();
          } catch (error) {
               toast.error(error.response?.data?.message || 'Booking failed');
          }
     };

     if (!event) return <div>Loading...</div>;

     return (
          <div className="max-w-3xl mx-auto">
               <div className="card">
                    <h1 className="text-3xl font-bold mb-4">
                         {i18n.language === 'hi' ? event.titleHindi : event.title}
                    </h1>
                    <p className="text-gray-600 mb-6">
                         {i18n.language === 'hi' ? event.descriptionHindi : event.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                         <div>
                              <label className="block mb-2 font-semibold">{t('attendees')}</label>
                              <input
                                   type="number"
                                   min="1"
                                   max={event.maxAttendees - event.currentAttendees}
                                   value={attendees}
                                   onChange={(e) => setAttendees(parseInt(e.target.value))}
                                   className="w-full px-4 py-2 border rounded-lg"
                              />
                         </div>

                         {event.foodCount && (
                              <div>
                                   <label className="block mb-2 font-semibold">{t('foodCount')}</label>
                                   <input
                                        type="number"
                                        min="0"
                                        value={foodCount}
                                        onChange={(e) => setFoodCount(parseInt(e.target.value))}
                                        className="w-full px-4 py-2 border rounded-lg"
                                   />
                              </div>
                         )}
                    </div>

                    <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6">
                         <div className="flex">
                              <div className="flex-shrink-0">
                                   <span className="text-2xl">ℹ️</span>
                              </div>
                              <div className="ml-3">
                                   <p className="text-sm text-amber-700 font-semibold">
                                        {i18n.language === 'hi' 
                                             ? 'विवरण जल्द ही उपलब्ध होंगे' 
                                             : 'The details will be available soon'}
                                   </p>
                              </div>
                         </div>
                    </div>

                    <div className="flex justify-between items-center">
                         <div className="text-2xl font-bold">
                              Total: ₹{event.price * attendees}
                         </div>
                         <button onClick={handleBooking} className="btn-primary">
                              {t('bookNow')}
                         </button>
                    </div>
               </div>
          </div>
     );
}
