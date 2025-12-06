import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Calendar, Heart, MapPin, Sparkles, Bell, Users, Flame } from 'lucide-react';
import EventCarousel from '../components/EventCarousel';

export default function Home() {
     const { t } = useTranslation();

     return (
          <div className="min-h-screen">
               {/* Mahakal Style Hero Section */}
               <section className="relative overflow-hidden rounded-3xl mb-12 temple-glow">
                    {/* Animated Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-black via-amber-950 to-black opacity-90"></div>

                    {/* Om Symbols Background */}
                    <div className="absolute inset-0 opacity-5">
                         <div className="absolute top-10 left-10 text-9xl animate-pulse">🕉️</div>
                         <div className="absolute bottom-10 right-10 text-9xl animate-pulse delay-75">🕉️</div>
                         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[200px]">🕉️</div>
                    </div>

                    <div className="relative text-center py-24 px-4">
                         {/* Trishul Symbol */}
                         <div className="text-8xl mb-6 animate-bounce">🔱</div>

                         {/* Main Title */}
                         <h1 className="text-5xl md:text-7xl font-bold mb-6 divine-text drop-shadow-2xl">
                              ॐ नमः शिवाय
                         </h1>

                         <div className="flex items-center justify-center gap-3 mb-4">
                              <Flame className="text-divine-gold w-8 h-8 animate-pulse" />
                              <div className="h-1 w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                              <Sparkles className="text-divine-gold w-8 h-8 animate-pulse" />
                              <div className="h-1 w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                              <Flame className="text-divine-gold w-8 h-8 animate-pulse" />
                         </div>

                         <h2 className="text-3xl md:text-5xl font-bold mb-4 text-divine-gold">
                              मंदिर बुकिंग सिस्टम
                         </h2>

                         <p className="text-xl md:text-2xl mb-8 text-yellow-200 font-semibold">
                              Temple & Ashram Booking System
                         </p>

                         <p className="text-lg mb-10 max-w-3xl mx-auto text-amber-100 leading-relaxed">
                              🙏 भक्ति और सेवा का पवित्र मंच | Divine Platform for Devotion and Service 🙏
                         </p>

                         {/* CTA Buttons */}
                         <div className="flex flex-wrap justify-center gap-6">
                              <Link to="/events" className="btn-primary text-xl">
                                   📅 कार्यक्रम देखें
                              </Link>
                              <Link to="/donations" className="btn-secondary text-xl">
                                   🪔 दान करें
                              </Link>
                         </div>
                    </div>

                    {/* Bottom Decorative Border */}
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-divine-gold via-yellow-400 to-divine-gold"></div>
               </section>

               {/* Event Carousel Section */}
               <section className="mb-12 md:mb-16 px-4">
                    <EventCarousel />
               </section>

               {/* Features Section - Mahakal Style */}
               <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12 px-4">
                    <div className="card hover:scale-105 transition-transform duration-300 temple-glow">
                         <div className="bg-gradient-to-br from-divine-gold to-yellow-600 w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-2xl">
                              <MapPin className="w-8 h-8 md:w-12 md:h-12 text-divine-dark" />
                         </div>
                         <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-3 divine-text text-center">6 मंदिर/आश्रम</h3>
                         <p className="text-amber-200 text-center font-medium text-sm md:text-base lg:text-lg">
                              मोनी बाबा आश्रम, सुंदरकांड, शिव अभिषेक, चातुर्मास, ग्यारस
                         </p>
                    </div>

                    <div className="card hover:scale-105 transition-transform duration-300 temple-glow">
                         <div className="bg-gradient-to-br from-divine-gold to-yellow-600 w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-2xl">
                              <Calendar className="w-8 h-8 md:w-12 md:h-12 text-divine-dark" />
                         </div>
                         <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-3 divine-text text-center">कार्यक्रम बुकिंग</h3>
                         <p className="text-amber-200 text-center font-medium text-sm md:text-base lg:text-lg">
                              पूजा, भजन, चातुर्मास और विशेष धार्मिक कार्यक्रम
                         </p>
                    </div>

                    <div className="card hover:scale-105 transition-transform duration-300 temple-glow sm:col-span-2 lg:col-span-1">
                         <div className="bg-gradient-to-br from-divine-gold to-yellow-600 w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-2xl">
                              <Heart className="w-8 h-8 md:w-12 md:h-12 text-divine-dark" />
                         </div>
                         <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-3 divine-text text-center">सुरक्षित दान</h3>
                         <p className="text-amber-200 text-center font-medium text-sm md:text-base lg:text-lg">
                              Razorpay के साथ 100% सुरक्षित भुगतान
                         </p>
                    </div>
               </section>

               {/* Services Section */}
               <section className="card mb-8 md:mb-12 temple-glow mx-4">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 md:mb-10 divine-text">
                         🙏 हमारी सेवाएं | Our Services 🙏
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                         <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 p-4 md:p-8 rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl transition border-2 border-divine-gold/40 hover:border-divine-gold">
                              <Bell className="w-8 h-8 md:w-12 md:h-12 text-divine-gold mb-3 md:mb-4" />
                              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 text-divine-gold">पूजा बुकिंग</h3>
                              <p className="text-amber-100 text-sm md:text-base lg:text-lg">विशेष पूजा और अनुष्ठान की ऑनलाइन बुकिंग</p>
                         </div>

                         <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 p-4 md:p-8 rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl transition border-2 border-divine-gold/40 hover:border-divine-gold">
                              <Users className="w-8 h-8 md:w-12 md:h-12 text-divine-gold mb-3 md:mb-4" />
                              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 text-divine-gold">सामूहिक भजन</h3>
                              <p className="text-amber-100 text-sm md:text-base lg:text-lg">शनिवार भजन और सत्संग कार्यक्रम</p>
                         </div>

                         <div className="bg-gradient-to-br from-amber-900/60 to-orange-900/60 p-4 md:p-8 rounded-xl md:rounded-2xl shadow-xl hover:shadow-2xl transition border-2 border-divine-gold/40 hover:border-divine-gold sm:col-span-2 lg:col-span-1">
                              <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-divine-gold mb-3 md:mb-4" />
                              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3 text-divine-gold">चातुर्मास प्रवास</h3>
                              <p className="text-amber-100 text-sm md:text-base lg:text-lg">आध्यात्मिक विश्राम और साधना</p>
                         </div>
                    </div>
               </section>

               {/* Call to Action - Mahakal Style */}
               <section className="text-center card temple-glow mx-4">
                    <div className="text-5xl md:text-7xl mb-4 md:mb-6">🔱</div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 divine-text">हर हर महादेव</h2>
                    <p className="text-base md:text-xl lg:text-2xl mb-6 md:mb-8 text-amber-200 px-4">आज ही जुड़ें और अपनी आध्यात्मिक यात्रा शुरू करें</p>
                    <Link to="/register" className="btn-primary text-base md:text-xl inline-block">
                         🕉️ रजिस्टर करें | Register Now
                    </Link>
               </section>
          </div>
     );
}
