import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../utils/api';

export default function EventCarousel() {
     const { i18n } = useTranslation();
     const [events, setEvents] = useState([]);
     const [currentIndex, setCurrentIndex] = useState(0);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          fetchEvents();
     }, []);

     useEffect(() => {
          // Auto-rotate carousel
          const interval = setInterval(() => {
               setCurrentIndex((prev) => (prev + 1) % events.length);
          }, 5000);
          return () => clearInterval(interval);
     }, [events.length]);

     const fetchEvents = async () => {
          try {
               const { data } = await api.get('/events?limit=10');
               setEvents(data.filter(e => e.isActive));
          } catch (error) {
               console.error('Failed to fetch events:', error);
          } finally {
               setLoading(false);
          }
     };

     const nextSlide = () => {
          setCurrentIndex((prev) => (prev + 1) % events.length);
     };

     const prevSlide = () => {
          setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
     };

     if (loading || events.length === 0) {
          return null;
     }

     const currentEvent = events[currentIndex];

     return (
          <div className="relative w-full h-64 md:h-96 lg:h-[500px] overflow-hidden rounded-lg mb-8">
               {/* Background Image */}
               <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
                    style={{
                         backgroundImage: currentEvent.image 
                              ? `url(${currentEvent.image})` 
                              : 'linear-gradient(80471c, #4A2511 0%, #764ba2 100%)',
                         transform: `scale(${1 + currentIndex * 0.02})`
                    }}
               >
                    <div className="absolute inset-0 from-black via-amber-950 "></div>
               </div>

               {/* Content */}
               <div className="relative z-10 h-full flex items-center justify-center p-8">
                    <div className="text-center text-yellow-400 max-w-4xl">
                         <h2 className="text-3xl md:text-5xl font-bold mb-4">
                              {i18n.language === 'hi' ? currentEvent.titleHindi : currentEvent.title}
                         </h2>
                         <p className="text-lg md:text-xl mb-6 text-amber-200 line-clamp-2">
                              {i18n.language === 'hi' 
                                   ? currentEvent.descriptionHindi 
                                   : currentEvent.description}
                         </p>
                         <div className="flex items-center justify-center gap-4 text-sm md:text-base">
                              <span>📅 {new Date(currentEvent.date).toLocaleDateString()}</span>
                              <span>🕐 {currentEvent.startTime} - {currentEvent.endTime}</span>
                              {currentEvent.price > 0 && (
                                   <span>₹{currentEvent.price}</span>
                              )}
                         </div>
                         <Link
                              to={`/events/${currentEvent._id}`}
                              className="inline-block mt-6 px-8 py-3 bg-divine-gold text-black font-bold rounded-lg hover:bg-amber-400 transition"
                         >
                              {i18n.language === 'hi' ? 'बुक करें' : 'Book Now'}
                         </Link>
                    </div>
               </div>

               {/* Navigation Arrows */}
               {events.length > 1 && (
                    <>
                         <button
                              onClick={prevSlide}
                              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition"
                         >
                              <ChevronLeft size={24} className="text-white" />
                         </button>
                         <button
                              onClick={nextSlide}
                              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition"
                         >
                              <ChevronRight size={24} className="text-white" />
                         </button>
                    </>
               )}

               {/* Dots Indicator */}
               {events.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                         {events.map((_, index) => (
                              <button
                                   key={index}
                                   onClick={() => setCurrentIndex(index)}
                                   className={`w-2 h-2 rounded-full transition ${
                                        index === currentIndex 
                                             ? 'bg-divine-gold w-8' 
                                             : 'bg-white bg-opacity-50'
                                   }`}
                              />
                         ))}
                    </div>
               )}
          </div>
     );
}

