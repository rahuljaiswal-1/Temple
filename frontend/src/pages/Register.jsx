import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { useAuthStore } from '../store/authStore';
import { User, Mail, Phone, Lock } from 'lucide-react';

export default function Register() {
     const { t } = useTranslation();
     const navigate = useNavigate();
     const setAuth = useAuthStore((state) => state.setAuth);
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          phone: '',
          password: ''
     });

     const handleSubmit = async (e) => {
          e.preventDefault();
          try {
               console.log('Submitting registration:', formData);
               const { data } = await api.post('/auth/register', formData);
               console.log('Registration response:', data);
               setAuth(data.user, data.token);
               toast.success('🙏 रजिस्ट्रेशन सफल! Registration successful!');
               navigate('/');
          } catch (error) {
               console.error('Registration error:', error);
               console.error('Error response:', error.response);
               const errorMessage = error.response?.data?.message || error.message || 'Registration failed';
               toast.error(errorMessage);
          }
     };

     return (
          <div className="min-h-screen flex items-center justify-center py-12 px-4">
               <div className="max-w-md w-full">
                    {/* Header */}
                    <div className="text-center mb-8">
                         <div className="text-7xl mb-4 animate-pulse">🕉️</div>
                         <h2 className="text-4xl font-bold divine-text mb-2">रजिस्टर | Register</h2>
                         <p className="text-amber-300 text-lg">नया खाता बनाएं</p>
                    </div>

                    {/* Form */}
                    <div className="card temple-glow">
                         <form onSubmit={handleSubmit} className="space-y-6">
                              <div>
                                   <label className="block text-lg font-bold text-divine-gold mb-3 flex items-center gap-2">
                                        <User className="w-5 h-5" />
                                        नाम | Name
                                   </label>
                                   <input
                                        type="text"
                                        required
                                        className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="अपना नाम"
                                   />
                              </div>

                              <div>
                                   <label className="block text-lg font-bold text-divine-gold mb-3 flex items-center gap-2">
                                        <Mail className="w-5 h-5" />
                                        Email
                                   </label>
                                   <input
                                        type="email"
                                        required
                                        className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="your@email.com"
                                   />
                              </div>

                              <div>
                                   <label className="block text-lg font-bold text-divine-gold mb-3 flex items-center gap-2">
                                        <Phone className="w-5 h-5" />
                                        फोन | Phone
                                   </label>
                                   <input
                                        type="tel"
                                        required
                                        className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+91 XXXXX XXXXX"
                                   />
                              </div>

                              <div>
                                   <label className="block text-lg font-bold text-divine-gold mb-3 flex items-center gap-2">
                                        <Lock className="w-5 h-5" />
                                        Password
                                   </label>
                                   <input
                                        type="password"
                                        required
                                        className="w-full px-6 py-4 bg-black/50 border-2 border-divine-gold/50 rounded-xl focus:border-divine-gold focus:ring-2 focus:ring-divine-gold/50 text-amber-100 text-lg"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="••••••••"
                                   />
                              </div>

                              <button type="submit" className="btn-primary w-full text-xl">
                                   ✍️ रजिस्टर करें | Register
                              </button>
                         </form>

                         <div className="text-center mt-6">
                              <p className="text-amber-300">
                                   पहले से खाता है? {' '}
                                   <Link to="/login" className="text-divine-gold font-bold hover:text-yellow-400 transition">
                                        लॉगिन करें
                                   </Link>
                              </p>
                         </div>
                    </div>

                    <div className="text-center mt-6 text-3xl">🔱</div>
               </div>
          </div>
     );
}
