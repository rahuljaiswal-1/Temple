import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { useAuthStore } from '../store/authStore';
import { Mail, Lock } from 'lucide-react';

export default function Login() {
     const { t } = useTranslation();
     const navigate = useNavigate();
     const setAuth = useAuthStore((state) => state.setAuth);
     const [formData, setFormData] = useState({ email: '', password: '' });

     const handleSubmit = async (e) => {
          e.preventDefault();
          try {
               const { data } = await api.post('/auth/login', formData);
               setAuth(data.user, data.token);
               toast.success('🙏 लॉगिन सफल! Login successful!');
               navigate('/');
          } catch (error) {
               toast.error(error.response?.data?.message || 'Login failed');
          }
     };

     return (
          <div className="min-h-screen flex items-center justify-center py-12 px-4">
               <div className="max-w-md w-full">
                    {/* Header */}
                    <div className="text-center mb-8">
                         <div className="text-7xl mb-4 animate-pulse">🔱</div>
                         <h2 className="text-4xl font-bold divine-text mb-2">लॉगिन | Login</h2>
                         <p className="text-amber-300 text-lg">अपने खाते में प्रवेश करें</p>
                    </div>

                    {/* Form */}
                    <div className="card temple-glow">
                         <form onSubmit={handleSubmit} className="space-y-6">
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
                                   🔐 लॉगिन करें | Login
                              </button>
                         </form>

                         <div className="text-center mt-6">
                              <p className="text-amber-300">
                                   खाता नहीं है? {' '}
                                   <Link to="/register" className="text-divine-gold font-bold hover:text-yellow-400 transition">
                                        रजिस्टर करें
                                   </Link>
                              </p>
                         </div>
                    </div>

                    <div className="text-center mt-6 text-3xl">🕉️</div>
               </div>
          </div>
     );
}
