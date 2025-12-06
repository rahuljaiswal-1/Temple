import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../utils/api';
import { MapPin, Phone, Mail, X, Calendar } from 'lucide-react';

// Import all mandir images
import mandir1 from '../mandir/1.jpg';
import mandir2 from '../mandir/2.jpg';
import mandir3 from '../mandir/3.jpg';
import mandir4 from '../mandir/4.jpg';
import mandir5 from '../mandir/5.jpg';
import mandir6 from '../mandir/6.jpg';
import mandir8 from '../mandir/8.jpg';
import mandir9 from '../mandir/9.jpg';
import mandir11 from '../mandir/11.jpg';
import mandir14 from '../mandir/14.jpg';

import mandir15 from '../mandir/15.jpg';


const mandirImages = [mandir1, mandir2, mandir3, mandir4, mandir5, mandir6, mandir8, mandir9, mandir11, mandir14, mandir15];

export default function Temples() {
     const { t, i18n } = useTranslation();
     const [temples, setTemples] = useState([]);
     const [selectedTemple, setSelectedTemple] = useState(null);
     const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

     useEffect(() => {
          fetchTemples();
     }, []);

     const fetchTemples = async () => {
          const { data } = await api.get('/temples');
          setTemples(data);
     };

     const openPhotoModal = (temple, photoIndex) => {
          setSelectedTemple(temple);
          setSelectedPhotoIndex(photoIndex);
     };

     const closePhotoModal = () => {
          setSelectedTemple(null);
          setSelectedPhotoIndex(0);
     };

     const navigatePhoto = (direction) => {
          if (!selectedTemple) return;
          const allPhotos = getTemplePhotos(selectedTemple);
          if (direction === 'next') {
               setSelectedPhotoIndex((prev) => (prev + 1) % allPhotos.length);
          } else {
               setSelectedPhotoIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
          }
     };

     const getTemplePhotos = (temple) => {
          const allPhotos = [];
          
          // Add assigned mandir images first (indices 0-7 correspond to mandirImages array)
          if (temple.assignedMandirImages && temple.assignedMandirImages.length > 0) {
               temple.assignedMandirImages.forEach(imageIndex => {
                    // imageIndex should be 0-7 for the 8 mandir images
                    if (imageIndex >= 0 && imageIndex < mandirImages.length) {
                         allPhotos.push(mandirImages[imageIndex]);
                    }
               });
          }
          
          // Then add temple-specific photos
          if (temple.photos && temple.photos.length > 0) {
               allPhotos.push(...temple.photos);
          } else if (temple.image) {
               allPhotos.push(temple.image);
          }
          
          return allPhotos;
     };

     return (
          <div className="py-4 md:py-8 px-4">
               {/* Header */}
               <div className="text-center mb-8 md:mb-12">
                    <div className="text-5xl md:text-7xl mb-4 md:mb-6 animate-pulse">🛕</div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 divine-text">
                         {i18n.language === 'hi' ? 'मंदिर दर्शन' : 'Mandir Darshan'}
                    </h1>
                    <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
                         <div className="h-0.5 md:h-1 w-12 md:w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                         <span className="text-2xl md:text-3xl">🕉️</span>
                         <div className="h-0.5 md:h-1 w-12 md:w-24 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                    </div>
                    <p className="text-base md:text-lg lg:text-xl text-amber-200 px-4">
                         {i18n.language === 'hi' 
                              ? 'सभी मंदिरों की छवियां और कार्यक्रम बुकिंग' 
                              : 'All Temple Images & Event Booking'}
                    </p>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {temples.map((temple) => {
                         const allPhotos = getTemplePhotos(temple);

                         return (
                              <div key={temple._id} className="card temple-glow hover:scale-105 transition-transform duration-300">
                                   {/* Temple Images Gallery */}
                                   {allPhotos.length > 0 && (
                                        <div className="mb-4">
                                             <div className="grid grid-cols-3 gap-2 mb-2">
                                                  {allPhotos.slice(0, 9).map((photo, index) => (
                                                       <div 
                                                            key={index}
                                                            className="relative cursor-pointer group overflow-hidden rounded-lg"
                                                            onClick={() => openPhotoModal(temple, index)}
                                                       >
                                                            <img 
                                                                 src={photo} 
                                                                 alt={`${temple.name} - Photo ${index + 1}`} 
                                                                 className="w-full h-32 md:h-36 object-cover rounded-lg transition-transform duration-300 group-hover:scale-110" 
                                                            />
                                                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-lg transition-all duration-300" />
                                                            {index === 8 && allPhotos.length > 9 && (
                                                                 <div className="absolute inset-0 bg-black bg-opacity-60 rounded-lg flex items-center justify-center">
                                                                      <span className="text-white font-bold text-sm">
                                                                           +{allPhotos.length - 9}
                                                                      </span>
                                                                 </div>
                                                            )}
                                                       </div>
                                                  ))}
                                             </div>
                                             <div className="text-center">
                                                  <p className="text-sm text-amber-300 font-semibold">
                                                       {allPhotos.length} {i18n.language === 'hi' ? 'छवियां' : 'Photos'} 
                                                       {i18n.language === 'hi' ? ' - देखने के लिए क्लिक करें' : ' - Click to view'}
                                                  </p>
                                             </div>
                                        </div>
                                   )}

                                   {/* Temple Info */}
                                   <div className="mb-4">
                                        <h3 className="text-2xl md:text-3xl font-bold mb-2 divine-text">
                                             {i18n.language === 'hi' ? temple.nameHindi : temple.name}
                                        </h3>
                                        <p className="text-gray-600 mb-4 text-sm md:text-base">
                                             {i18n.language === 'hi' ? temple.descriptionHindi : temple.description}
                                        </p>
                                        <div className="space-y-2 text-sm text-gray-600">
                                             <div className="flex items-center gap-2">
                                                  <MapPin size={16} className="text-divine-gold flex-shrink-0" />
                                                  <span className="text-xs md:text-sm">{temple.address}</span>
                                             </div>
                                             {temple.phone && (
                                                  <div className="flex items-center gap-2">
                                                       <Phone size={16} className="text-divine-gold flex-shrink-0" />
                                                       <span className="text-xs md:text-sm">{temple.phone}</span>
                                                  </div>
                                             )}
                                             {temple.email && (
                                                  <div className="flex items-center gap-2">
                                                       <Mail size={16} className="text-divine-gold flex-shrink-0" />
                                                       <span className="text-xs md:text-sm break-all">{temple.email}</span>
                                                  </div>
                                             )}
                                        </div>
                                   </div>
                                   
                                   {/* Booking Section */}
                                   <div className="pt-4 border-t-2 border-divine-gold/30 space-y-3">
                                        <div className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 p-3 rounded-lg border border-divine-gold/30">
                                             <p className="text-divine-gold text-sm font-semibold mb-2 text-center">
                                                  {i18n.language === 'hi' ? '📅 कार्यक्रम बुकिंग उपलब्ध' : '📅 Event Booking Available'}
                                             </p>
                                             <p className="text-amber-200 text-xs text-center">
                                                  {i18n.language === 'hi' 
                                                       ? 'इस मंदिर के लिए सभी कार्यक्रम देखें और बुक करें' 
                                                       : 'View and book all events for this temple'}
                                             </p>
                                        </div>
                                        <Link 
                                             to={`/events?temple=${temple._id}`}
                                             className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base md:text-lg font-bold"
                                        >
                                             <Calendar size={22} />
                                             <span>{i18n.language === 'hi' ? 'कार्यक्रम बुक करें' : 'Book Events'}</span>
                                        </Link>
                                   </div>
                              </div>
                         );
                    })}
               </div>

               {temples.length === 0 && (
                    <div className="text-center py-12 md:py-16 px-4">
                         <div className="text-5xl md:text-6xl mb-4">🕉️</div>
                         <p className="text-xl md:text-2xl text-amber-300 mb-2">
                              {i18n.language === 'hi' ? 'कोई मंदिर उपलब्ध नहीं है' : 'No temples available'}
                         </p>
                         <p className="text-lg md:text-xl text-amber-400">
                              {i18n.language === 'hi' ? 'कृपया बाद में पुनः प्रयास करें' : 'Please try again later'}
                         </p>
                    </div>
               )}

               {/* Photo Modal */}
               {selectedTemple && (
                    <div 
                         className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
                         onClick={closePhotoModal}
                    >
                         <div className="relative max-w-4xl w-full max-h-[90vh]">
                              <button
                                   onClick={closePhotoModal}
                                   className="absolute top-4 right-4 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-colors"
                              >
                                   <X size={24} className="text-white" />
                              </button>
                              
                              {getTemplePhotos(selectedTemple).length > 1 && (
                                   <>
                                        <button
                                             onClick={(e) => {
                                                  e.stopPropagation();
                                                  navigatePhoto('prev');
                                             }}
                                             className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-colors"
                                        >
                                             <span className="text-white text-2xl">‹</span>
                                        </button>
                                        <button
                                             onClick={(e) => {
                                                  e.stopPropagation();
                                                  navigatePhoto('next');
                                             }}
                                             className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-colors"
                                        >
                                             <span className="text-white text-2xl">›</span>
                                        </button>
                                   </>
                              )}

                              <img
                                   src={getTemplePhotos(selectedTemple)[selectedPhotoIndex]}
                                   alt={`${selectedTemple.name} - Photo ${selectedPhotoIndex + 1}`}
                                   className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                                   onClick={(e) => e.stopPropagation()}
                              />
                              
                              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg">
                                   {selectedPhotoIndex + 1} / {getTemplePhotos(selectedTemple).length}
                              </div>
                         </div>
                    </div>
               )}
          </div>
     );
}
