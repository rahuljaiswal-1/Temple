import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { Calendar, MapPin, Users, Utensils, Clock, CheckCircle, XCircle, AlertCircle, Heart, Mail, Phone } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Bookings() {
     const { t, i18n } = useTranslation();
     const location = useLocation();
     const { user } = useAuthStore();
     const [bookings, setBookings] = useState([]);
     const [donations, setDonations] = useState([]);
     const [loading, setLoading] = useState(true);
     const [selectedBooking, setSelectedBooking] = useState(null);
     const [selectedDonation, setSelectedDonation] = useState(null);

     useEffect(() => {
          fetchBookings();

          const onFocus = () => fetchBookings();
          document.addEventListener('visibilitychange', onFocus);
          return () => document.removeEventListener('visibilitychange', onFocus);
     }, []);

     useEffect(() => {
          // If navigating from booking success, show details for the new booking
          if (location.state?.showDetails && location.state?.bookingId && bookings.length > 0) {
               const booking = bookings.find(b => b._id === location.state.bookingId);
               if (booking) {
                    setSelectedBooking(booking);
               }
          }
     }, [bookings, location.state]);

     const fetchBookings = async () => {
          try {
               setLoading(true);
               const bookingsData = await api.get('/bookings');
               setBookings(bookingsData.data || []);
               
               // Fetch user's donations if logged in
               if (user) {
                    try {
                         const donationsData = await api.get('/donations');
                         setDonations(donationsData.data || []);
                    } catch (donationError) {
                         // If donations endpoint fails, just continue without donations
                         console.log('Could not fetch donations:', donationError);
                         setDonations([]);
                    }
               } else {
                    setDonations([]);
               }
          } catch (error) {
               toast.error(error.response?.data?.message || 'Could not load bookings');
          } finally {
               setLoading(false);
          }
     };

     const getStatusIcon = (status) => {
          switch (status) {
               case 'confirmed':
               case 'paid':
                    return <CheckCircle className="w-5 h-5 text-green-600" />;
               case 'pending':
                    return <AlertCircle className="w-5 h-5 text-yellow-600" />;
               case 'cancelled':
               case 'failed':
                    return <XCircle className="w-5 h-5 text-red-600" />;
               default:
                    return <Clock className="w-5 h-5 text-gray-600" />;
          }
     };

     const formatDate = (dateString) => {
          if (!dateString) return 'N/A';
          const date = new Date(dateString);
          return date.toLocaleDateString(i18n.language === 'hi' ? 'hi-IN' : 'en-US', {
               year: 'numeric',
               month: 'long',
               day: 'numeric',
               hour: '2-digit',
               minute: '2-digit'
          });
     };

     return (
          <div className="max-w-6xl mx-auto px-4 py-6">
               <h1 className="text-3xl md:text-4xl font-bold mb-6 divine-text">
                    {i18n.language === 'hi' ? 'मेरी बुकिंग' : 'My Bookings'}
               </h1>

               {loading ? (
                    <div className="text-center py-12">
                         <div className="text-gray-500 text-lg">{t('loading') || 'Loading...'}</div>
                    </div>
               ) : bookings.length === 0 ? (
                    <div className="text-center py-12">
                         <div className="text-5xl mb-4">📅</div>
                         <p className="text-gray-500 text-lg">
                              {i18n.language === 'hi' 
                                   ? 'अभी तक कोई बुकिंग नहीं है। बुकिंग पूरी करने के बाद यहां दिखाई देगी।' 
                                   : 'No bookings yet. Complete a booking to see it here.'}
                         </p>
                    </div>
               ) : (
                    <div className="grid lg:grid-cols-3 gap-6">
                         {/* Bookings List */}
                         <div className="lg:col-span-2 space-y-4">
                    {bookings.map((booking) => (
                                   <div 
                                        key={booking._id} 
                                        className={`card cursor-pointer transition-all hover:shadow-lg ${
                                             selectedBooking?._id === booking._id ? 'ring-2 ring-divine-gold' : ''
                                        }`}
                                        onClick={() => setSelectedBooking(booking)}
                                   >
                              <div className="flex justify-between items-start gap-4">
                                             <div className="space-y-2 flex-1">
                                                  <div className="flex items-center gap-2 flex-wrap">
                                                       <span className="px-3 py-1 rounded-full bg-divine-gold/20 text-divine-gold text-xs font-semibold">
                                                            {booking.bookingType === 'event' 
                                                                 ? (i18n.language === 'hi' ? 'कार्यक्रम' : 'Event') 
                                                                 : (i18n.language === 'hi' ? 'मंदिर' : 'Temple')}
                                             </span>
                                                       <div className="flex items-center gap-1 text-sm text-gray-500">
                                                            <Calendar className="w-4 h-4" />
                                                            <span>{formatDate(booking.createdAt)}</span>
                                                       </div>
                                        </div>
                                                  <h3 className="text-xl font-bold divine-text">
                                             {booking.bookingType === 'event'
                                                  ? (i18n.language === 'hi' ? booking.event?.titleHindi : booking.event?.title)
                                                  : (i18n.language === 'hi' ? booking.temple?.nameHindi : booking.temple?.name)}
                                        </h3>
                                                  <div className="flex items-center gap-2 text-gray-600">
                                                       <MapPin className="w-4 h-4 text-divine-gold" />
                                                       <span className="text-sm">
                                             {i18n.language === 'hi' ? booking.temple?.nameHindi : booking.temple?.name}
                                                       </span>
                                                  </div>
                                             </div>
                                             <div className="text-right space-y-2">
                                                  <div className="text-2xl font-bold text-divine-gold">₹{booking.amount}</div>
                                                  <div className="flex items-center justify-end gap-2">
                                                       {getStatusIcon(booking.paymentStatus)}
                                                       <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                                            booking.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-red-100 text-red-800'
                                                       }`}>
                                                            {i18n.language === 'hi' 
                                                                 ? (booking.paymentStatus === 'paid' ? 'भुगतान' : 
                                                                    booking.paymentStatus === 'pending' ? 'लंबित' : 'असफल')
                                                                 : booking.paymentStatus}
                                                       </span>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              ))}
                         </div>

                         {/* Booking Details Sidebar */}
                         <div className="lg:col-span-1">
                              {selectedBooking ? (
                                   <div className="card sticky top-6">
                                        <h2 className="text-2xl font-bold mb-4 divine-text">
                                             {i18n.language === 'hi' ? 'बुकिंग विवरण' : 'Booking Details'}
                                        </h2>
                                        
                                        <div className="space-y-4">
                                             {/* Program/Event Info */}
                                             {selectedBooking.bookingType === 'event' && selectedBooking.event && (
                                                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-divine-gold/20">
                                                       <h3 className="font-bold text-lg mb-2 divine-text">
                                                            {i18n.language === 'hi' ? selectedBooking.event.titleHindi : selectedBooking.event.title}
                                                       </h3>
                                                       <p className="text-sm text-gray-600 mb-3">
                                                            {i18n.language === 'hi' ? selectedBooking.event.descriptionHindi : selectedBooking.event.description}
                                                       </p>
                                                       {selectedBooking.event.date && (
                                                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                                                 <Calendar className="w-4 h-4 text-divine-gold" />
                                                                 <span>{formatDate(selectedBooking.event.date)}</span>
                                                            </div>
                                                       )}
                                                  </div>
                                             )}

                                             {/* Temple Info */}
                                             {selectedBooking.temple && (
                                                  <div>
                                                       <h4 className="font-semibold mb-2 text-divine-gold">
                                                            {i18n.language === 'hi' ? 'मंदिर' : 'Temple'}
                                                       </h4>
                                                       <p className="text-gray-700 mb-1">
                                                            {i18n.language === 'hi' ? selectedBooking.temple.nameHindi : selectedBooking.temple.name}
                                                       </p>
                                                       {selectedBooking.temple.address && (
                                                            <p className="text-sm text-gray-600 flex items-start gap-2">
                                                                 <MapPin className="w-4 h-4 text-divine-gold mt-0.5 flex-shrink-0" />
                                                                 <span>{selectedBooking.temple.address}</span>
                                                            </p>
                                                       )}
                                                  </div>
                                             )}

                                             {/* Booking Info */}
                                             <div className="border-t pt-4 space-y-3">
                                                  <div className="flex items-center justify-between">
                                                       <span className="text-gray-600 flex items-center gap-2">
                                                            <Users className="w-4 h-4 text-divine-gold" />
                                                            {i18n.language === 'hi' ? 'उपस्थित लोग' : 'Attendees'}
                                                       </span>
                                                       <span className="font-semibold">{selectedBooking.attendees}</span>
                                                  </div>
                                                  
                                                  {selectedBooking.foodCount > 0 && (
                                                       <div className="flex items-center justify-between">
                                                            <span className="text-gray-600 flex items-center gap-2">
                                                                 <Utensils className="w-4 h-4 text-divine-gold" />
                                                                 {i18n.language === 'hi' ? 'भोजन की संख्या' : 'Food Count'}
                                                            </span>
                                                            <span className="font-semibold">{selectedBooking.foodCount}</span>
                                                       </div>
                                                  )}

                                                  <div className="flex items-center justify-between">
                                                       <span className="text-gray-600">{i18n.language === 'hi' ? 'कुल राशि' : 'Total Amount'}</span>
                                                       <span className="text-xl font-bold text-divine-gold">₹{selectedBooking.amount}</span>
                                                  </div>

                                                  <div className="flex items-center justify-between">
                                                       <span className="text-gray-600">{i18n.language === 'hi' ? 'भुगतान स्थिति' : 'Payment Status'}</span>
                                                       <div className="flex items-center gap-2">
                                                            {getStatusIcon(selectedBooking.paymentStatus)}
                                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                                 selectedBooking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                                                 selectedBooking.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                 'bg-red-100 text-red-800'
                                                            }`}>
                                                                 {i18n.language === 'hi' 
                                                                      ? (selectedBooking.paymentStatus === 'paid' ? 'भुगतान' : 
                                                                         selectedBooking.paymentStatus === 'pending' ? 'लंबित' : 'असफल')
                                                                      : selectedBooking.paymentStatus}
                                                            </span>
                                                       </div>
                                                  </div>

                                                  <div className="flex items-center justify-between">
                                                       <span className="text-gray-600">{i18n.language === 'hi' ? 'बुकिंग स्थिति' : 'Booking Status'}</span>
                                                       <div className="flex items-center gap-2">
                                                            {getStatusIcon(selectedBooking.status)}
                                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                                 selectedBooking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                                 selectedBooking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                 selectedBooking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                                 'bg-blue-100 text-blue-800'
                                                            }`}>
                                                                 {i18n.language === 'hi' 
                                                                      ? (selectedBooking.status === 'confirmed' ? 'पुष्टि' : 
                                                                         selectedBooking.status === 'pending' ? 'लंबित' : 
                                                                         selectedBooking.status === 'cancelled' ? 'रद्द' : 'पूर्ण')
                                                                      : selectedBooking.status}
                                                            </span>
                                                       </div>
                                                  </div>

                                                  {selectedBooking.approvalStatus && (
                                                       <div className="flex items-center justify-between">
                                                            <span className="text-gray-600">{i18n.language === 'hi' ? 'अनुमोदन स्थिति' : 'Approval Status'}</span>
                                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                                 selectedBooking.approvalStatus === 'approved' ? 'bg-green-100 text-green-800' :
                                                                 selectedBooking.approvalStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                 'bg-red-100 text-red-800'
                                                            }`}>
                                                                 {i18n.language === 'hi' 
                                                                      ? (selectedBooking.approvalStatus === 'approved' ? 'अनुमोदित' : 
                                                                         selectedBooking.approvalStatus === 'pending' ? 'लंबित' : 'अस्वीकृत')
                                                                      : selectedBooking.approvalStatus}
                                                            </span>
                                                       </div>
                                                  )}

                                                  <div className="pt-3 border-t">
                                                       <p className="text-xs text-gray-500 mb-1">
                                                            {i18n.language === 'hi' ? 'बुकिंग तिथि' : 'Booking Date'}
                                                       </p>
                                                       <p className="text-sm text-gray-700">{formatDate(selectedBooking.createdAt)}</p>
                                                  </div>

                                                  {selectedBooking.notes && (
                                                       <div className="pt-3 border-t">
                                                            <p className="text-xs text-gray-500 mb-1">
                                                                 {i18n.language === 'hi' ? 'नोट्स' : 'Notes'}
                                                            </p>
                                                            <p className="text-sm text-gray-700">{selectedBooking.notes}</p>
                                                       </div>
                                                  )}

                                                  {selectedBooking.approvalNotes && (
                                                       <div className="pt-3 border-t">
                                                            <p className="text-xs text-gray-500 mb-1">
                                                                 {i18n.language === 'hi' ? 'अनुमोदन नोट्स' : 'Approval Notes'}
                                                            </p>
                                                            <p className="text-sm text-gray-700">{selectedBooking.approvalNotes}</p>
                                                       </div>
                                                  )}

                                                  {/* Info Message */}
                                                  <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded mt-4">
                                                       <p className="text-xs text-amber-700">
                                                            {i18n.language === 'hi' 
                                                                 ? 'ℹ️ विवरण जल्द ही उपलब्ध होंगे' 
                                                                 : 'ℹ️ The details will be available soon'}
                                                       </p>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              ) : (
                                   <div className="card text-center py-8">
                                        <div className="text-4xl mb-3">📋</div>
                                        <p className="text-gray-500">
                                             {i18n.language === 'hi' 
                                                  ? 'बुकिंग चुनें विवरण देखने के लिए' 
                                                  : 'Select a booking to view details'}
                                        </p>
                                   </div>
                              )}
                         </div>
                    </div>
               )}

               {/* Donations Section */}
               {donations.length > 0 && (
                    <div className="mt-8">
                         <h2 className="text-2xl md:text-3xl font-bold mb-6 divine-text flex items-center gap-2">
                              <Heart className="w-6 h-6 text-divine-gold" />
                              {i18n.language === 'hi' ? 'मेरे दान' : 'My Donations'}
                         </h2>
                         <div className="grid lg:grid-cols-3 gap-6">
                              {/* Donations List */}
                              <div className="lg:col-span-2 space-y-4">
                                   {donations.map((donation) => (
                                        <div 
                                             key={donation._id} 
                                             className={`card cursor-pointer transition-all hover:shadow-lg ${
                                                  selectedDonation?._id === donation._id ? 'ring-2 ring-divine-gold' : ''
                                             }`}
                                             onClick={() => setSelectedDonation(donation)}
                                        >
                                             <div className="flex justify-between items-start gap-4">
                                                  <div className="space-y-2 flex-1">
                                                       <div className="flex items-center gap-2 flex-wrap">
                                                            <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-semibold">
                                                                 {i18n.language === 'hi' ? 'दान' : 'Donation'}
                                                            </span>
                                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                                 <Calendar className="w-4 h-4" />
                                                                 <span>{formatDate(donation.createdAt)}</span>
                                                            </div>
                                                       </div>
                                                       <h3 className="text-xl font-bold divine-text">
                                                            {i18n.language === 'hi' ? donation.temple?.nameHindi : donation.temple?.name}
                                                       </h3>
                                                       {donation.purpose && (
                                                            <p className="text-sm text-gray-600">{donation.purpose}</p>
                                                       )}
                                   </div>
                                   <div className="text-right space-y-2">
                                                       <div className="text-2xl font-bold text-divine-gold">₹{donation.amount}</div>
                                                       <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            donation.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                                            donation.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                       'bg-red-100 text-red-800'
                                             }`}>
                                                            {i18n.language === 'hi' 
                                                                 ? (donation.paymentStatus === 'paid' ? 'भुगतान' : 
                                                                    donation.paymentStatus === 'pending' ? 'लंबित' : 'असफल')
                                                                 : donation.paymentStatus}
                                        </span>
                                   </div>
                              </div>
                         </div>
                    ))}
                              </div>

                              {/* Donation Details Sidebar */}
                              <div className="lg:col-span-1">
                                   {selectedDonation ? (
                                        <div className="card sticky top-6">
                                             <h2 className="text-2xl font-bold mb-4 divine-text">
                                                  {i18n.language === 'hi' ? 'दान विवरण' : 'Donation Details'}
                                             </h2>
                                             
                                             <div className="space-y-4">
                                                  {/* Donor Information */}
                                                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-lg border border-divine-gold/20">
                                                       <h3 className="font-bold text-lg mb-3 divine-text flex items-center gap-2">
                                                            <Heart className="w-5 h-5 text-divine-gold" />
                                                            {i18n.language === 'hi' ? 'दाता की जानकारी' : 'Donor Information'}
                                                       </h3>
                                                       <div className="space-y-2">
                                                            <div className="flex items-center gap-2">
                                                                 <Users className="w-4 h-4 text-divine-gold" />
                                                                 <span className="text-sm text-gray-700">
                                                                      <strong>{i18n.language === 'hi' ? 'नाम' : 'Name'}:</strong> {selectedDonation.donorName}
                                                                 </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                 <Mail className="w-4 h-4 text-divine-gold" />
                                                                 <span className="text-sm text-gray-700">
                                                                      <strong>Email:</strong> {selectedDonation.email}
                                                                 </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                 <Phone className="w-4 h-4 text-divine-gold" />
                                                                 <span className="text-sm text-gray-700">
                                                                      <strong>{i18n.language === 'hi' ? 'फोन' : 'Phone'}:</strong> {selectedDonation.phone}
                                                                 </span>
                                                            </div>
                                                       </div>
                                                  </div>

                                                  {/* Temple Info */}
                                                  {selectedDonation.temple && (
                                                       <div>
                                                            <h4 className="font-semibold mb-2 text-divine-gold">
                                                                 {i18n.language === 'hi' ? 'मंदिर' : 'Temple'}
                                                            </h4>
                                                            <p className="text-gray-700 mb-1">
                                                                 {i18n.language === 'hi' ? selectedDonation.temple.nameHindi : selectedDonation.temple.name}
                                                            </p>
                                                       </div>
                                                  )}

                                                  {/* Donation Info */}
                                                  <div className="border-t pt-4 space-y-3">
                                                       <div className="flex items-center justify-between">
                                                            <span className="text-gray-600">{i18n.language === 'hi' ? 'दान राशि' : 'Donation Amount'}</span>
                                                            <span className="text-xl font-bold text-divine-gold">₹{selectedDonation.amount}</span>
                                                       </div>

                                                       {selectedDonation.purpose && (
                                                            <div className="pt-3 border-t">
                                                                 <p className="text-xs text-gray-500 mb-1">
                                                                      {i18n.language === 'hi' ? 'उद्देश्य' : 'Purpose'}
                                                                 </p>
                                                                 <p className="text-sm text-gray-700">{selectedDonation.purpose}</p>
                                                            </div>
                                                       )}

                                                       <div className="flex items-center justify-between">
                                                            <span className="text-gray-600">{i18n.language === 'hi' ? 'भुगतान स्थिति' : 'Payment Status'}</span>
                                                            <div className="flex items-center gap-2">
                                                                 {getStatusIcon(selectedDonation.paymentStatus)}
                                                                 <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                                      selectedDonation.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                                                      selectedDonation.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                      'bg-red-100 text-red-800'
                                                                 }`}>
                                                                      {i18n.language === 'hi' 
                                                                           ? (selectedDonation.paymentStatus === 'paid' ? 'भुगतान' : 
                                                                              selectedDonation.paymentStatus === 'pending' ? 'लंबित' : 'असफल')
                                                                           : selectedDonation.paymentStatus}
                                                                 </span>
                                                            </div>
                                                       </div>

                                                       <div className="pt-3 border-t">
                                                            <p className="text-xs text-gray-500 mb-1">
                                                                 {i18n.language === 'hi' ? 'दान तिथि' : 'Donation Date'}
                                                            </p>
                                                            <p className="text-sm text-gray-700">{formatDate(selectedDonation.createdAt)}</p>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   ) : (
                                        <div className="card text-center py-8">
                                             <div className="text-4xl mb-3">💝</div>
                                             <p className="text-gray-500">
                                                  {i18n.language === 'hi' 
                                                       ? 'दान चुनें विवरण देखने के लिए' 
                                                       : 'Select a donation to view details'}
                                             </p>
                                        </div>
                                   )}
                              </div>
                         </div>
               </div>
               )}
          </div>
     );
}
