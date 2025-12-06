import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
     const { t, i18n } = useTranslation();
     const { user, logout } = useAuthStore();
     const [isOpen, setIsOpen] = useState(false);

     const toggleLanguage = () => {
          i18n.changeLanguage(i18n.language === 'hi' ? 'en' : 'hi');
     };

     return (
          <nav className="bg-gradient-to-r from-black via-amber-950 to-black text-white shadow-2xl border-b-4 border-divine-gold sticky top-0 z-50 backdrop-blur-md">
               <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center h-20">
                         <Link to="/" className="text-2xl font-bold flex items-center gap-3 hover:text-divine-gold transition group">
                              <span className="text-4xl group-hover:scale-110 transition-transform">🔱</span>
                              <div>
                                   <div className="divine-text text-xl">ॐ नमः शिवाय</div>
                                   <div className="text-sm text-amber-300">मंदिर बुकिंग</div>
                              </div>
                         </Link>

                         <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-divine-gold">
                              {isOpen ? <X size={32} /> : <Menu size={32} />}
                         </button>

                         <div className={`${isOpen ? 'block' : 'hidden'} md:flex md:items-center md:space-x-8 absolute md:relative top-20 md:top-0 left-0 right-0 bg-gradient-to-r from-black via-amber-950 to-black md:bg-transparent p-6 md:p-0 shadow-2xl md:shadow-none border-b-2 border-divine-gold md:border-0`}>
                              <Link to="/" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                   🏠 {t('home')}
                              </Link>
                              <Link to="/temples" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                   🛕 {i18n.language === 'hi' ? 'मंदिर' : 'Mandir'}
                              </Link>
                              <Link to="/events" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                   📅 {t('events')}
                              </Link>
                              <Link to="/donations" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                   🪔 {t('donations')}
                              </Link>

                              {user ? (
                                   <>
                                        <Link to="/bookings" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                             📋 {t('bookings')}
                                        </Link>
                                        {user.role === 'super_admin' && (
                                             <Link to="/super-admin" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                                  👑 {t('superAdmin') || 'Super Admin'}
                                             </Link>
                                        )}
                                        {user.role === 'admin' && (
                                             <Link to="/admin" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                                  👤 {t('admin')}
                                             </Link>
                                        )}
                                        <button onClick={logout} className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg text-left">
                                             🚪 {t('logout')}
                                        </button>
                                   </>
                              ) : (
                                   <>
                                        <Link to="/login" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                             🔐 {t('login')}
                                        </Link>
                                        <Link to="/register" className="block md:inline hover:text-divine-gold font-bold py-3 md:py-0 transition text-lg border-b border-amber-800 md:border-0">
                                             ✍️ {t('register')}
                                        </Link>
                                   </>
                              )}

                              <button onClick={toggleLanguage} className="btn-primary text-sm mt-4 md:mt-0">
                                   {i18n.language === 'hi' ? '🇬🇧 English' : '🇮🇳 हिंदी'}
                              </button>
                         </div>
                    </div>
               </div>
          </nav>
     );
}
