import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { Heart, User, Mail, Phone, IndianRupee, MessageSquare } from 'lucide-react';
// import qrImage from '../image/WhatsApp Image 2025-11-21 at 23.02.43_59b59306.jpg';

export default function Donations() {
     const { t, i18n } = useTranslation();
     const [formData, setFormData] = useState({
          donorName: '',
          email: '',
          phone: '',
          amount: '',
          purpose: '',
          isAnonymous: false
     });
     const [phoneError, setPhoneError] = useState('');

     const loadRazorpayScript = () => {
          return new Promise((resolve) => {
               const script = document.createElement('script');
               script.src = 'https://checkout.razorpay.com/v1/checkout.js';
               script.onload = () => resolve(true);
               script.onerror = () => resolve(false);
               document.body.appendChild(script);
          });
     };

     const validatePhone = (phone) => {
          // Remove any non-numeric characters
          const cleanedPhone = phone.replace(/\D/g, '');
          
          // Check if it's exactly 10 digits
          if (cleanedPhone.length === 0) {
               return i18n.language === 'hi' ? 'फोन नंबर आवश्यक है' : 'Phone number is required';
          }
          if (cleanedPhone.length !== 10) {
               return i18n.language === 'hi' 
                    ? 'कृपया 10 अंकों का मोबाइल नंबर दर्ज करें' 
                    : 'Please enter a 10-digit mobile number';
          }
          // Check if it starts with valid Indian mobile number prefix (6-9)
          if (!/^[6-9]/.test(cleanedPhone)) {
               return i18n.language === 'hi' 
                    ? 'कृपया वैध भारतीय मोबाइल नंबर दर्ज करें' 
                    : 'Please enter a valid Indian mobile number';
          }
          return '';
     };

     const handlePhoneChange = (e) => {
          const value = e.target.value;
          // Only allow digits, max 10
          const numericValue = value.replace(/\D/g, '').slice(0, 10);
          
          setFormData({ ...formData, phone: numericValue });
          
          // Validate and set error
          const error = validatePhone(numericValue);
          setPhoneError(error);
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          
          // Validate phone before submission
          const phoneValidationError = validatePhone(formData.phone);
          if (phoneValidationError) {
               setPhoneError(phoneValidationError);
               toast.error(phoneValidationError);
               return;
          }
          
          try {
               const scriptLoaded = await loadRazorpayScript();
               if (!scriptLoaded) {
                    toast.error('Could not load payment gateway. Please retry.');
                    return;
               }

               // Get first temple as default for general donation
               const { data: temples } = await api.get('/temples');
               const defaultTemple = temples[0]?._id;

               const { data: donation } = await api.post('/donations', {
                    ...formData,
                    temple: defaultTemple
               });

               const { data: order } = await api.post('/payments/create-order', {
                    donationId: donation._id,
                    amount: formData.amount,
                    templeId: defaultTemple
               });

               const options = {
                    key: order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
                    amount: order.amount,
                    currency: order.currency || 'INR',
                    name: 'Temple Donation',
                    order_id: order.orderId,
                    method: {
                         upi: true, // Enables Google Pay/PhonePe/other UPI
                         card: true,
                         netbanking: true,
                         wallet: true,
                    },
                    handler: async (response) => {
                         await api.post('/payments/verify', response);
                         toast.success('🙏 दान सफल रहा! Donation successful!');
                         setFormData({ donorName: '', email: '', phone: '', amount: '', purpose: '', isAnonymous: false });
                    },
                    modal: {
                         ondismiss: () => toast.error('Payment cancelled'),
                    },
                    prefill: {
                         name: formData.donorName,
                         email: formData.email,
                         contact: formData.phone,
                    },
               };

               const rzp = new window.Razorpay(options);
               rzp.open();
          } catch (error) {
               toast.error(error.response?.data?.message || 'Donation failed');
          }
     };

     return (
          <div className="max-w-4xl mx-auto py-4 md:py-8 px-4">
               {/* Header Section */}
               <div className="text-center mb-8 md:mb-12">
                    <div className="text-5xl md:text-7xl mb-4 md:mb-6 animate-bounce">🪔</div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 divine-text">
                         दान करें | Donate
                    </h1>
                    <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
                         <div className="h-0.5 md:h-1 w-12 md:w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                         <Heart className="text-divine-gold w-6 h-6 md:w-8 md:h-8" />
                         <div className="h-0.5 md:h-1 w-12 md:w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                    </div>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-amber-200 mb-2 px-4">
                         🙏 आपका दान मंदिर सेवा में सहायक होगा
                    </p>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-amber-300 px-4">
                         Your donation will support temple services
                    </p>
               </div>

               {/* Donation Form */}
               <div className="card temple-glow">
                    <div className="text-center mb-8">
                         <p className="text-xl md:text-2xl text-divine-gold font-bold mb-2">
                              🕉️ सामान्य दान | General Donation
                         </p>
                         <p className="text-amber-200 text-sm md:text-base">
                              आपका दान सभी मंदिरों की सेवा में उपयोग होगा
                         </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                         {/* Donor Name */}
                         <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 rounded-2xl p-6 border-2 border-divine-gold/40">
                              <label className="block text-xl font-bold text-divine-gold mb-4 flex items-center gap-2">
                                   <User className="w-6 h-6" />
                                   नाम | Name
                              </label>
                              <input
                                   type="text"
                                   required
                                   placeholder="अपना नाम दर्ज करें"
                                   className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg placeholder-amber-600"
                                   value={formData.donorName}
                                   onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                              />
                         </div>

                         {/* Email and Phone */}
                         <div className="grid md:grid-cols-2 gap-6">
                              <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 rounded-2xl p-6 border-2 border-divine-gold/40">
                                   <label className="block text-xl font-bold text-divine-gold mb-4 flex items-center gap-2">
                                        <Mail className="w-6 h-6" />
                                        Email
                                   </label>
                                   <input
                                        type="email"
                                        required
                                        placeholder="your@email.com"
                                        className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg placeholder-amber-600"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                   />
                              </div>

                              <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 rounded-2xl p-6 border-2 border-divine-gold/40">
                                   <label className="block text-xl font-bold text-divine-gold mb-4 flex items-center gap-2">
                                        <Phone className="w-6 h-6" />
                                        फोन | Phone (10 अंक | 10 digits)
                                   </label>
                                   <input
                                        type="tel"
                                        required
                                        placeholder={i18n.language === 'hi' ? '9876543210' : '9876543210'}
                                        maxLength="10"
                                        pattern="[6-9][0-9]{9}"
                                        className={`w-full px-6 py-4 bg-black/50 border-2 rounded-xl focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg placeholder-amber-600 ${
                                             phoneError 
                                                  ? 'border-red-500 focus:border-red-500' 
                                                  : 'border-divine-gold/50 focus:border-divine-gold'
                                        }`}
                                        value={formData.phone}
                                        onChange={handlePhoneChange}
                                   />
                                   {phoneError && (
                                        <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                             <span>⚠️</span>
                                             <span>{phoneError}</span>
                                        </p>
                                   )}
                                   {!phoneError && formData.phone.length > 0 && formData.phone.length < 10 && (
                                        <p className="mt-2 text-sm text-amber-400">
                                             {i18n.language === 'hi' 
                                                  ? `${10 - formData.phone.length} अंक और दर्ज करें` 
                                                  : `${10 - formData.phone.length} more digits needed`}
                                        </p>
                                   )}
                              </div>
                         </div>

                         {/* Amount */}
                         <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 rounded-2xl p-6 border-2 border-divine-gold/40">
                              <label className="block text-xl font-bold text-divine-gold mb-4 flex items-center gap-2">
                                   <IndianRupee className="w-6 h-6" />
                                   राशि | Amount (₹)
                              </label>
                              <input
                                   type="number"
                                   required
                                   min="1"
                                   max="1000000"
                                   step="1"
                                   placeholder="₹ 100"
                                   className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg placeholder-amber-600"
                                   value={formData.amount}
                                   onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                              />
                              <div className="mt-4 flex flex-wrap gap-3">
                                   {[100, 500, 1000, 2100, 5000, 11000].map((amt) => (
                                        <button
                                             key={amt}
                                             type="button"
                                             onClick={() => setFormData({ ...formData, amount: amt })}
                                             className="px-6 py-2 bg-divine-gold/20 hover:bg-divine-gold/40 border border-divine-gold rounded-full text-divine-gold font-bold transition"
                                        >
                                             ₹{amt}
                                        </button>
                                   ))}
                              </div>
                         </div>

                         {/* Purpose */}
                         <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 rounded-2xl p-6 border-2 border-divine-gold/40">
                              <label className="block text-xl font-bold text-divine-gold mb-4 flex items-center gap-2">
                                   <MessageSquare className="w-6 h-6" />
                                   उद्देश्य | Purpose (Optional)
                              </label>
                              <textarea
                                   className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg placeholder-amber-600"
                                   rows="4"
                                   placeholder="दान का उद्देश्य लिखें..."
                                   value={formData.purpose}
                                   onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                              />
                         </div>

                         {/* Anonymous Checkbox */}
                         <div className="flex items-center gap-4 bg-gradient-to-br from-amber-900/60 to-orange-900/60 rounded-2xl p-6 border-2 border-divine-gold/40">
                              <input
                                   type="checkbox"
                                   id="anonymous"
                                   className="w-6 h-6 rounded border-divine-gold"
                                   checked={formData.isAnonymous}
                                   onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                              />
                              <label htmlFor="anonymous" className="text-xl text-amber-200 font-semibold cursor-pointer">
                                   🙏 गुमनाम दान | Anonymous Donation
                              </label>
                         </div>

                         {/* Submit Button */}
                         <div className="text-center pt-4">
                              <button type="submit" className="btn-primary text-lg md:text-xl lg:text-2xl px-8 md:px-12 py-4 md:py-5 w-full sm:w-auto">
                                   🪔 अभी दान करें | Donate Now
                              </button>
                         </div>
                    </form>
               </div>

               {/* Bottom Message */}
               <div className="text-center mt-8 md:mt-12 px-4">
                    <p className="text-base md:text-lg lg:text-xl text-amber-300 mb-2">
                         🙏 आपकी भक्ति और दान से मंदिर सेवा संभव है
                    </p>
                    <p className="text-sm md:text-base lg:text-lg text-amber-400">
                         Your devotion and donation makes temple service possible
                    </p>
                    <div className="text-4xl md:text-5xl mt-4 md:mt-6">🕉️</div>
               </div>
               {/* QR Code Payment Section */}
               {/* <div className="card temple-glow mt-8 p-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-divine-gold mb-4">
                         📱 Direct QR Donation (PhonePe / UPI)
                    </h2>

                    <p className="text-amber-200 mb-4">
                         Scan the QR code below to donate directly using PhonePe / UPI
                    </p>

                    <div className="flex justify-center">
                         <img
                              src={qrImage}
                              alt="Donation QR"
                              className="w-64 h-64 md:w-80 md:h-80 rounded-xl shadow-lg border-2 border-divine-gold"
                         />
                    </div>

                    <p className="text-amber-300 mt-4 text-lg font-semibold">
प्रेम से बड़ा कोई धर्म नहीं होता हैं, दान से बड़ा कोई कर्म नहीं होता हैं.                    </p>

                    <p className="text-amber-400 text-sm mt-1">
                         Scan & Pay Using Any UPI App
                    </p>
               </div> */}


          </div>

     );
}
