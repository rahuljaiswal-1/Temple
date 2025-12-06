import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../utils/api';
import { Calendar, MapPin, Users, Clock, Bell, Sparkles, Flame } from 'lucide-react';

// Traditional Events Data
const traditionalEvents = [
     {
          id: 'daily_poojan',
          icon: '🪔',
          title: 'दैनिक पूजन',
          titleEn: 'Daily Poojan',
          eventType: 'daily_poojan',
          description: 'प्रतिदिन सुबह और शाम होने वाली नियमित पूजा। भगवान शिव की आराधना के साथ मंदिर में दैनिक रूप से संपन्न होने वाली पवित्र पूजा।',
          descriptionEn: 'Regular daily worship performed every morning and evening. Sacred daily prayers dedicated to Lord Shiva.',
          time: 'सुबह 6:00 AM - 8:00 AM, शाम 6:00 PM - 8:00 PM',
          benefits: 'दैनिक पूजन से मन की शांति, आध्यात्मिक उन्नति और भगवान शिव की कृपा प्राप्त होती है।',
          benefitsEn: 'Daily worship brings peace of mind, spiritual progress, and blessings of Lord Shiva.',
          mantras: ['ॐ नमः शिवाय', 'महामृत्युंजय मंत्र'],
          price: 0,
          bookingRequired: false
     },
     {
          id: 'rudrabhishek',
          icon: '🔱',
          title: 'रुद्राभिषेक',
          titleEn: 'Rudrabhishek',
          eventType: 'rudrabhishek',
          description: 'शिवलिंग पर जल, दूध, घी, शहद और बिल्व पत्र से किया जाने वाला विशेष अभिषेक। रुद्राभिषेक में 108 बार जल अर्पित करके भगवान शिव की विशेष आराधना की जाती है।',
          descriptionEn: 'Special abhishek performed on Shivling with water, milk, ghee, honey, and bilva leaves. Rudrabhishek involves offering water 108 times in special worship of Lord Shiva.',
          time: 'सुबह 7:00 AM - 9:00 AM',
          benefits: 'रुद्राभिषेक से सभी प्रकार के कष्ट दूर होते हैं, धन-धान्य की वृद्धि होती है और भगवान शिव की विशेष कृपा प्राप्त होती है।',
          benefitsEn: 'Rudrabhishek removes all troubles, increases wealth and prosperity, and brings special blessings of Lord Shiva.',
          mantras: ['रुद्र मंत्र', 'ॐ नमो भगवते रुद्राय', 'महामृत्युंजय मंत्र'],
          duration: '1-2 घंटे',
          price: 500,
          panditAvailable: true,
          bookingRequired: true
     },
     {
          id: 'bhasma_aarti',
          icon: '🔥',
          title: 'भस्म आरती',
          titleEn: 'Bhasma Aarti',
          eventType: 'bhasma_aarti',
          description: 'भस्म (विभूति) से की जाने वाली विशेष आरती। यह आरती भगवान शिव की सबसे पवित्र आरती मानी जाती है जो शिवरात्रि और विशेष अवसरों पर संपन्न की जाती है।',
          descriptionEn: 'Special aarti performed with bhasma (sacred ash). This is considered the most sacred aarti of Lord Shiva, performed on Shivratri and special occasions.',
          time: 'रात्रि 8:00 PM - 9:00 PM',
          benefits: 'भस्म आरती से सभी पापों का नाश होता है, मोक्ष की प्राप्ति होती है और भगवान शिव की असीम कृपा मिलती है।',
          benefitsEn: 'Bhasma Aarti destroys all sins, grants liberation, and brings infinite blessings of Lord Shiva.',
          mantras: ['ॐ नमः शिवाय', 'शिव तांडव स्तोत्र'],
          duration: '45 मिनट',
          price: 0,
          bookingRequired: false
     },
     {
          id: 'sundarkand_path',
          icon: '📿',
          title: 'सुंदरकांड पाठ',
          titleEn: 'Sundarkand Path',
          eventType: 'sundarkand_path',
          description: 'रामचरितमानस का सुंदरकांड पाठ। हनुमान जी की महिमा का वर्णन करने वाला यह पाठ विशेष रूप से मंगलवार और शनिवार को संपन्न किया जाता है।',
          descriptionEn: 'Recitation of Sundarkand from Ramcharitmanas. This path describing the glory of Lord Hanuman is especially performed on Tuesdays and Saturdays.',
          time: 'शाम 5:00 PM - 7:00 PM',
          benefits: 'सुंदरकांड पाठ से सभी कष्ट दूर होते हैं, हनुमान जी की कृपा मिलती है और मनोकामनाएं पूर्ण होती हैं।',
          benefitsEn: 'Sundarkand Path removes all troubles, brings blessings of Lord Hanuman, and fulfills desires.',
          mantras: ['श्री राम जय राम जय जय राम', 'हनुमान चालीसा'],
          duration: '2 घंटे',
          price: 200,
          panditAvailable: true,
          bookingRequired: true
     },
     {
          id: 'bhajan_sandhya',
          icon: '🎵',
          title: 'भजन संध्या',
          titleEn: 'Bhajan Sandhya',
          eventType: 'bhajan_sandhya',
          description: 'शनिवार की शाम होने वाली भजन संध्या। सभी भक्त मिलकर भगवान शिव, हनुमान जी और अन्य देवताओं के भजन गाते हैं।',
          descriptionEn: 'Bhajan evening held every Saturday. All devotees together sing bhajans of Lord Shiva, Hanuman, and other deities.',
          time: 'शनिवार शाम 6:00 PM - 8:00 PM',
          benefits: 'भजन संध्या से मन को शांति मिलती है, आध्यात्मिक आनंद की अनुभूति होती है और सामूहिक भक्ति का लाभ मिलता है।',
          benefitsEn: 'Bhajan Sandhya brings peace to mind, spiritual joy, and benefits of collective devotion.',
          mantras: ['भजन और कीर्तन'],
          duration: '2 घंटे',
          price: 0,
          foodCount: true,
          bookingRequired: false
     },
     {
          id: 'sandhya_aarti',
          icon: '🕯️',
          title: 'संध्या आरती',
          titleEn: 'Sandhya Aarti',
          eventType: 'sandhya_aarti',
          description: 'प्रतिदिन शाम को होने वाली संध्या आरती। दीप, धूप, फूल और घंटियों के साथ भगवान शिव की विशेष आरती।',
          descriptionEn: 'Evening aarti performed daily. Special aarti of Lord Shiva with lamps, incense, flowers, and bells.',
          time: 'शाम 6:30 PM - 7:00 PM',
          benefits: 'संध्या आरती से दिन की समाप्ति पवित्रता के साथ होती है और भगवान शिव की रात्रि कालीन कृपा प्राप्त होती है।',
          benefitsEn: 'Sandhya Aarti ends the day with sanctity and brings Lord Shiva\'s blessings for the night.',
          mantras: ['ॐ जय शिव ओंकारा', 'शिव आरती'],
          duration: '30 मिनट',
          price: 0,
          bookingRequired: false
     },
     {
          id: 'chaturmas_tapasya',
          icon: '🧘',
          title: 'मोनी बाबा चातुर्मास तपस्या',
          titleEn: 'Moni Baba Chaturmas Tapasya',
          eventType: 'chaturmas_tapasya',
          description: 'मोनी बाबा की चातुर्मास तपस्या। चार महीने की कठोर तपस्या जो आषाढ़ शुक्ल एकादशी से कार्तिक शुक्ल एकादशी तक चलती है।',
          descriptionEn: 'Moni Baba\'s Chaturmas Tapasya. Four months of rigorous penance from Ashadh Shukla Ekadashi to Kartik Shukla Ekadashi.',
          time: 'चातुर्मास अवधि',
          benefits: 'चातुर्मास तपस्या से आध्यात्मिक उन्नति, मोक्ष की प्राप्ति और भगवान की विशेष कृपा मिलती है।',
          benefitsEn: 'Chaturmas Tapasya brings spiritual progress, liberation, and special divine blessings.',
          mantras: ['तपस्या और साधना'],
          duration: '4 महीने',
          price: 0,
          requiresApproval: true,
          bookingRequired: true
     },
     {
          id: 'maha_shivratri',
          icon: '🌙',
          title: 'महा शिवरात्रि',
          titleEn: 'Maha Shivratri',
          eventType: 'maha_shivratri',
          description: 'वर्ष का सबसे महत्वपूर्ण शिव पर्व। रात्रि भर जागरण, रुद्राभिषेक, भस्म आरती और विशेष पूजा का आयोजन।',
          descriptionEn: 'The most important Shiva festival of the year. All-night vigil, Rudrabhishek, Bhasma Aarti, and special worship.',
          time: 'रात्रि 6:00 PM - सुबह 6:00 AM',
          benefits: 'महा शिवरात्रि पर पूजा करने से सभी पापों का नाश होता है और भगवान शिव की असीम कृपा प्राप्त होती है।',
          benefitsEn: 'Worship on Maha Shivratri destroys all sins and brings infinite blessings of Lord Shiva.',
          mantras: ['महामृत्युंजय मंत्र', 'शिव तांडव स्तोत्र', 'लिंगाष्टकम'],
          duration: '12 घंटे',
          price: 1000,
          panditAvailable: true,
          bookingRequired: true
     },
     {
          id: 'shravan_maas',
          icon: '🌧️',
          title: 'श्रावण मास',
          titleEn: 'Shravan Maas',
          eventType: 'shravan_maas',
          description: 'श्रावण मास में प्रतिदिन विशेष पूजा और रुद्राभिषेक। यह महीना भगवान शिव को समर्पित है और सभी सोमवार को विशेष पूजा होती है।',
          descriptionEn: 'Special daily worship and Rudrabhishek during Shravan month. This month is dedicated to Lord Shiva with special worship every Monday.',
          time: 'पूरे महीने',
          benefits: 'श्रावण मास में पूजा करने से भगवान शिव की विशेष कृपा मिलती है और सभी मनोकामनाएं पूर्ण होती हैं।',
          benefitsEn: 'Worship during Shravan month brings special blessings of Lord Shiva and fulfills all desires.',
          mantras: ['ॐ नमः शिवाय', 'रुद्र मंत्र'],
          duration: 'पूरा महीना',
          price: 500,
          panditAvailable: true,
          bookingRequired: true
     },
     {
          id: 'pradosh_vrat',
          icon: '⭐',
          title: 'प्रदोष व्रत',
          titleEn: 'Pradosh Vrat',
          eventType: 'pradosh_vrat',
          description: 'हर महीने की त्रयोदशी (13वीं तिथि) को होने वाला प्रदोष व्रत। संध्या काल में विशेष पूजा और आरती।',
          descriptionEn: 'Pradosh Vrat observed on the 13th day (Trayodashi) of every month. Special worship and aarti during evening time.',
          time: 'त्रयोदशी संध्या 6:00 PM - 8:00 PM',
          benefits: 'प्रदोष व्रत से भगवान शिव प्रसन्न होते हैं, सभी कष्ट दूर होते हैं और मोक्ष की प्राप्ति होती है।',
          benefitsEn: 'Pradosh Vrat pleases Lord Shiva, removes all troubles, and grants liberation.',
          mantras: ['प्रदोष व्रत कथा', 'शिव मंत्र'],
          duration: '2 घंटे',
          price: 300,
          panditAvailable: true,
          bookingRequired: true
     },
     {
          id: 'pandit_poojan',
          icon: '👨‍🦲',
          title: 'पंडित जी पूजन',
          titleEn: 'Pandit Ji Poojan',
          eventType: 'pandit_poojan',
          description: 'विशेष पंडित जी द्वारा संपन्न पूजा। विवाह, गृह प्रवेश, नामकरण आदि विशेष अवसरों के लिए पंडित जी उपलब्ध हैं।',
          descriptionEn: 'Worship performed by special Pandit. Pandits are available for special occasions like marriage, housewarming, naming ceremony, etc.',
          time: 'अनुसूची अनुसार',
          benefits: 'पंडित जी द्वारा पूजा से सभी कार्य सफल होते हैं और देवी-देवताओं की विशेष कृपा प्राप्त होती है।',
          benefitsEn: 'Worship by Pandit ensures success in all endeavors and brings special blessings of deities.',
          mantras: ['वैदिक मंत्र', 'पुराणिक मंत्र'],
          duration: 'आवश्यकता अनुसार',
          price: 500,
          panditAvailable: true,
          bookingRequired: true
     }
];

export default function Events() {
     const { t, i18n } = useTranslation();
     const [searchParams] = useSearchParams();
     const [events, setEvents] = useState([]);
     const [temples, setTemples] = useState([]);
     const [selectedCategory, setSelectedCategory] = useState('all');
     const templeId = searchParams.get('temple');

     useEffect(() => {
          fetchTemples();
          fetchEvents();
     }, [templeId]);

     const fetchTemples = async () => {
          try {
               const { data } = await api.get('/temples');
               setTemples(data);
          } catch (error) {
               console.error('Error:', error);
          }
     };

     const fetchEvents = async () => {
          try {
               const url = templeId ? `/events?temple=${templeId}` : '/events';
               const { data } = await api.get(url);
               setEvents(data);
          } catch (error) {
               console.error('Error:', error);
          }
     };

     const selectedTemple = templeId ? temples.find(t => t._id === templeId) : null;

     const getEventDetails = (eventType) => {
          return traditionalEvents.find(e => e.eventType === eventType) || null;
     };

     return (
          <div className="py-4 md:py-8 px-4 min-h-screen">
               {/* Spiritual Header with Bells and Incense */}
               <div className="relative text-center mb-8 md:mb-12 overflow-hidden">
                    {/* Animated Background Elements */}
                    <div className="absolute inset-0 opacity-10">
                         <div className="absolute top-10 left-10 text-6xl animate-bounce">🔔</div>
                         <div className="absolute top-20 right-20 text-5xl animate-pulse">🕯️</div>
                         <div className="absolute bottom-10 left-1/4 text-4xl animate-pulse delay-75">🪔</div>
                         <div className="absolute bottom-20 right-1/4 text-5xl animate-bounce delay-100">🔔</div>
                    </div>

                    <div className="relative">
                         <div className="text-5xl md:text-7xl mb-4 md:mb-6 animate-pulse">🔱</div>
                         <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 divine-text">
                              ॐ पूजा एवं धार्मिक कार्यक्रम | Pooja & Religious Events ॐ
                         </h1>
                         <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
                              <Bell className="text-divine-gold w-6 h-6 md:w-8 md:h-8 animate-pulse" />
                              <div className="h-0.5 md:h-1 w-12 md:w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                              <span className="text-2xl md:text-3xl">🪔</span>
                              <div className="h-0.5 md:h-1 w-12 md:w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                              <Flame className="text-divine-gold w-6 h-6 md:w-8 md:h-8 animate-pulse" />
                         </div>
                         <p className="text-base md:text-lg lg:text-xl text-amber-200 px-4 mb-2">
                              शिव मंदिर - पवित्र पूजा और आध्यात्मिक अनुभव
                         </p>
                         <p className="text-sm md:text-base text-amber-300 px-4">
                              Shiv Mandir  - Sacred Worship & Spiritual Experience
                         </p>
                    </div>
               </div>

               {/* Traditional Events Section */}
               <section className="mb-12 md:mb-16">
                    <div className="text-center mb-8">
                         <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold divine-text mb-4">
                              🕉️ पारंपरिक पूजा एवं अनुष्ठान | Traditional Pooja & Rituals 🕉️
                         </h2>
                         <div className="flex items-center justify-center gap-2 mb-4">
                              <Sparkles className="text-divine-gold" />
                              <p className="text-amber-200 text-sm md:text-base">
                                   सभी पारंपरिक पूजा और धार्मिक कार्यक्रमों का विस्तृत विवरण
                              </p>
                              <Sparkles className="text-divine-gold" />
                         </div>
                    </div>

                    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                         {traditionalEvents.map((event) => (
                              <div 
                                   key={event.id} 
                                   className="card temple-glow hover:scale-105 transition-all duration-300 relative overflow-hidden"
                              >
                                   {/* Decorative Elements */}
                                   <div className="absolute top-2 right-2 text-2xl opacity-20">🕉️</div>
                                   
                                   <div className="text-center mb-4">
                                        <div className="text-5xl md:text-6xl mb-3">{event.icon}</div>
                                        <h3 className="text-xl md:text-2xl font-bold divine-text mb-2">
                                             {i18n.language === 'hi' ? event.title : event.titleEn}
                                        </h3>
                                   </div>

                                   <div className="space-y-3 mb-4">
                                        <p className="text-amber-200 text-sm md:text-base leading-relaxed">
                                             {i18n.language === 'hi' ? event.description : event.descriptionEn}
                                        </p>
                                        
                                        <div className="bg-amber-900/30 p-3 rounded-lg border border-divine-gold/30">
                                             <div className="flex items-start gap-2 mb-2">
                                                  <Clock className="w-4 h-4 text-divine-gold mt-1 flex-shrink-0" />
                                                  <span className="text-amber-100 text-xs md:text-sm">{event.time}</span>
                                             </div>
                                             {event.duration && (
                                                  <div className="flex items-start gap-2">
                                                       <span className="text-divine-gold text-xs">⏱️</span>
                                                       <span className="text-amber-100 text-xs md:text-sm">अवधि: {event.duration}</span>
                                                  </div>
                                             )}
                                        </div>

                                        {event.mantras && event.mantras.length > 0 && (
                                             <div className="bg-black/40 p-3 rounded-lg">
                                                  <p className="text-divine-gold text-xs mb-2 font-semibold">📿 मंत्र:</p>
                                                  <div className="space-y-1">
                                                       {event.mantras.map((mantra, idx) => (
                                                            <p key={idx} className="text-amber-300 text-xs">• {mantra}</p>
                                                       ))}
                                                  </div>
                                             </div>
                                        )}

                                        <div className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 p-3 rounded-lg border border-divine-gold/20">
                                             <p className="text-divine-gold text-xs mb-1 font-semibold">✨ लाभ:</p>
                                             <p className="text-amber-100 text-xs md:text-sm">
                                                  {i18n.language === 'hi' ? event.benefits : event.benefitsEn}
                                             </p>
                                        </div>
                                   </div>

                                   <div className="flex items-center justify-between pt-4 border-t-2 border-divine-gold/30">
                                        <div>
                                             {event.price === 0 ? (
                                                  <span className="text-lg font-bold text-green-400">निःशुल्क</span>
                                             ) : (
                                                  <span className="text-xl font-bold text-divine-gold">₹{event.price}</span>
                                             )}
                                        </div>
                                        <div className="flex gap-2">
                                             {event.panditAvailable && (
                                                  <span className="text-xs bg-divine-gold/20 text-divine-gold px-2 py-1 rounded">
                                                       👨‍🦲 पंडित उपलब्ध
                                                  </span>
                                             )}
                                             {event.bookingRequired ? (
                                                  <Link to={`/donations?price=${event.price}`} className="btn-primary text-xs md:text-sm px-3 py-1">
     बुक करें
</Link>

                                             ) : (
                                                  <span className="text-xs text-amber-300">खुला सभी के लिए</span>
                                             )}
                                        </div>
                                   </div>
                              </div>
                         ))}
                    </div>
               </section>

               {/* Scheduled Events Section */}
               <section className="mb-12 md:mb-16">
                    <div className="text-center mb-8">
                         <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold divine-text mb-4">
                              📅 आगामी कार्यक्रम | Upcoming Events 📅
                         </h2>
                         {selectedTemple ? (
                              <div className="card temple-glow mb-6 max-w-2xl mx-auto">
                                   <div className="flex items-center justify-center gap-3 mb-2">
                                        <MapPin className="text-divine-gold" size={24} />
                                        <h3 className="text-xl md:text-2xl font-bold divine-text">
                                             {i18n.language === 'hi' ? selectedTemple.nameHindi : selectedTemple.name}
                                        </h3>
                                   </div>
                                   <p className="text-amber-200 text-sm md:text-base mb-3">
                                        {i18n.language === 'hi' 
                                             ? 'इस मंदिर के लिए आगामी कार्यक्रम' 
                                             : 'Upcoming events for this temple'}
                                   </p>
                                   <Link 
                                        to="/events" 
                                        className="text-divine-gold hover:text-yellow-400 text-sm underline"
                                   >
                                        {i18n.language === 'hi' ? 'सभी मंदिरों के कार्यक्रम देखें' : 'View all temple events'}
                                   </Link>
                              </div>
                         ) : (
                              <p className="text-amber-200 text-sm md:text-base">
                                   निर्धारित तिथि और समय पर होने वाले विशेष कार्यक्रम
                              </p>
                         )}
                    </div>

                    {events.length > 0 ? (
                         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                              {events.map((event) => {
                                   const eventDetails = getEventDetails(event.eventType);
                                   return (
                                        <div key={event._id} className="card hover:scale-105 transition-transform duration-300 temple-glow">
                                             <div className="text-5xl mb-4 text-center">
                                                  {eventDetails?.icon || '🪔'}
                                             </div>

                                             <h3 className="text-2xl font-bold mb-4 divine-text text-center">
                                                  {i18n.language === 'hi' ? event.titleHindi : event.title}
                                             </h3>

                                             <div className="space-y-3 text-amber-200 mb-6">
                                                  <div className="flex items-center gap-3">
                                                       <MapPin className="w-5 h-5 text-divine-gold" />
                                                       <span className="font-semibold">{i18n.language === 'hi' ? event.temple?.nameHindi : event.temple?.name}</span>
                                                  </div>
                                                  <div className="flex items-center gap-3">
                                                       <Calendar className="w-5 h-5 text-divine-gold" />
                                                       <span>{new Date(event.date).toLocaleDateString('hi-IN')}</span>
                                                  </div>
                                                  <div className="flex items-center gap-3">
                                                       <Clock className="w-5 h-5 text-divine-gold" />
                                                       <span>{event.startTime} - {event.endTime}</span>
                                                  </div>
                                                  <div className="flex items-center gap-3">
                                                       <Users className="w-5 h-5 text-divine-gold" />
                                                       <span>{event.currentAttendees}/{event.maxAttendees} उपस्थित</span>
                                                  </div>
                                             </div>

                                             <div className="flex justify-between items-center pt-4 border-t-2 border-divine-gold/30">
                                                  <span className="text-2xl font-bold text-divine-gold">₹{event.price}</span>
                                                  <Link to={`/donations?event=${event._id}&price=${event.price}`} className="btn-primary">
     बुक करें
</Link>

                                             </div>
                                        </div>
                                   );
                              })}
                         </div>
                    ) : (
                         <div className="text-center py-12 md:py-16 px-4 card temple-glow">
                              <div className="text-5xl md:text-6xl mb-4">🕉️</div>
                              <p className="text-xl md:text-2xl text-amber-300 mb-2">कोई आगामी कार्यक्रम नहीं है</p>
                              <p className="text-lg md:text-xl text-amber-400">No upcoming events scheduled</p>
                              <p className="text-sm md:text-base text-amber-200 mt-4">
                                   कृपया पारंपरिक पूजा अनुभाग देखें | Please check Traditional Pooja section above
                              </p>
                         </div>
                    )}
               </section>

               {/* Moni Baba Chaturmas Info */}
               <section className="card temple-glow mb-8 md:mb-12">
                    <div className="text-center mb-6">
                         <div className="text-5xl md:text-6xl mb-4">🧘</div>
                         <h2 className="text-2xl md:text-3xl font-bold divine-text mb-3">
                              मोनी बाबा चातुर्मास तपस्या
                         </h2>
                         <h3 className="text-xl md:text-2xl text-divine-gold mb-4">
                              Moni Baba Chaturmas Tapasya
                         </h3>
                    </div>
                    <div className="space-y-4 text-amber-200 text-sm md:text-base leading-relaxed">
                         <p>
                              मोनी बाबा की चातुर्मास तपस्या एक विशेष आध्यात्मिक अवधि है जो आषाढ़ शुक्ल एकादशी से कार्तिक शुक्ल एकादशी तक चलती है। 
                              यह चार महीने की कठोर तपस्या और साधना की अवधि है।
                         </p>
                         <p>
                              Moni Baba's Chaturmas Tapasya is a special spiritual period from Ashadh Shukla Ekadashi to Kartik Shukla Ekadashi. 
                              This is a four-month period of rigorous penance and spiritual practice.
                         </p>
                         <div className="bg-amber-900/30 p-4 rounded-lg border border-divine-gold/30 mt-4">
                              <p className="text-divine-gold font-semibold mb-2">📋 बुकिंग के लिए:</p>
                              <p className="text-amber-100">
                                   चातुर्मास तपस्या में भाग लेने के लिए पहले से बुकिंग आवश्यक है। कृपया मंदिर प्रशासन से संपर्क करें।
                              </p>
                              <p className="text-amber-100 mt-2">
                                   Prior booking is required to participate in Chaturmas Tapasya. Please contact temple administration.
                              </p>
                         </div>
                    </div>
               </section>

               {/* Pandit Availability Info */}
               <section className="card temple-glow">
                    <div className="text-center mb-6">
                         <div className="text-4xl md:text-5xl mb-4">👨‍🦲</div>
                         <h2 className="text-2xl md:text-3xl font-bold divine-text mb-3">
                              पंडित जी उपलब्धता
                         </h2>
                         <h3 className="text-xl md:text-2xl text-divine-gold mb-4">
                              Pandit Ji Availability
                         </h3>
                    </div>
                    <div className="space-y-4 text-amber-200 text-sm md:text-base">
                         <p>
                              विशेष पूजा, विवाह, गृह प्रवेश, नामकरण, यज्ञ और अन्य धार्मिक कार्यों के लिए अनुभवी पंडित जी उपलब्ध हैं।
                         </p>
                         <p>
                              Experienced Pandits are available for special poojas, marriages, housewarming, naming ceremonies, yajnas, and other religious functions.
                         </p>
                         <div className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 p-4 rounded-lg border border-divine-gold/30">
                              <p className="text-divine-gold font-semibold mb-2">📞 संपर्क करें:</p>
                              <p className="text-amber-100">
                                   पंडित जी की सेवाएं बुक करने के लिए कृपया मंदिर कार्यालय से संपर्क करें या ऑनलाइन बुकिंग करें।
                              </p>
                         </div>
                    </div>
               </section>
          </div>
     );
}
