import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../utils/api';
import { User, Phone, Mail, Star, MapPin } from 'lucide-react';
import SearchBar from '../components/SearchBar';

export default function Pandits() {
     const { t, i18n } = useTranslation();
     const [pandits, setPandits] = useState([]);
     const [loading, setLoading] = useState(true);
     const [searchQuery, setSearchQuery] = useState('');

     useEffect(() => {
          fetchPandits();
     }, []);

     const fetchPandits = async (query = '') => {
          try {
               setLoading(true);
               const params = query ? { search: query } : {};
               const { data } = await api.get('/pandits', { params });
               setPandits(data);
          } catch (error) {
               console.error('Failed to fetch pandits:', error);
          } finally {
               setLoading(false);
          }
     };

     const handleSearch = (query) => {
          setSearchQuery(query);
          fetchPandits(query);
     };

     return (
          <div className="max-w-6xl mx-auto px-4 py-8">
               <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 divine-text">
                         {i18n.language === 'hi' ? 'पंडित जी' : 'Pandit Ji'}
                    </h1>
                    <p className="text-lg text-amber-200">
                         {i18n.language === 'hi' 
                              ? 'हमारे अनुभवी पंडितों से पूजा-पाठ करवाएं' 
                              : 'Book Pooja with our experienced Pandits'}
                    </p>
               </div>

               <div className="mb-8">
                    <SearchBar onSearch={handleSearch} />
               </div>

               {loading ? (
                    <div className="text-center py-12">
                         <div className="text-gray-500">Loading...</div>
                    </div>
               ) : pandits.length === 0 ? (
                    <div className="text-center py-12">
                         <p className="text-gray-500">
                              {i18n.language === 'hi' 
                                   ? 'कोई पंडित उपलब्ध नहीं है' 
                                   : 'No pandits available'}
                         </p>
                    </div>
               ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {pandits.map((pandit) => (
                              <div key={pandit._id} className="card temple-glow hover:scale-105 transition-transform">
                                   <div className="text-center mb-4">
                                        {pandit.photo ? (
                                             <img 
                                                  src={pandit.photo} 
                                                  alt={pandit.name}
                                                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-divine-gold"
                                             />
                                        ) : (
                                             <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-divine-gold/20 flex items-center justify-center text-4xl">
                                                  👨‍🦲
                                             </div>
                                        )}
                                        <h3 className="text-2xl font-bold divine-text">
                                             {i18n.language === 'hi' ? pandit.nameHindi : pandit.name}
                                        </h3>
                                        {pandit.rating > 0 && (
                                             <div className="flex items-center justify-center gap-1 mt-2">
                                                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                                  <span className="font-semibold">{pandit.rating.toFixed(1)}</span>
                                             </div>
                                        )}
                                   </div>

                                   {pandit.specialization && pandit.specialization.length > 0 && (
                                        <div className="mb-4">
                                             <p className="text-sm text-gray-600 mb-2">
                                                  {i18n.language === 'hi' ? 'विशेषज्ञता' : 'Specialization'}
                                             </p>
                                             <div className="flex flex-wrap gap-2">
                                                  {pandit.specialization.map((spec, idx) => (
                                                       <span key={idx} className="px-3 py-1 bg-divine-gold/20 text-divine-gold rounded-full text-xs">
                                                            {spec}
                                                       </span>
                                                  ))}
                                             </div>
                                        </div>
                                   )}

                                   {pandit.experience && (
                                        <p className="text-sm text-gray-600 mb-2">
                                             {i18n.language === 'hi' 
                                                  ? `अनुभव: ${pandit.experience} वर्ष` 
                                                  : `Experience: ${pandit.experience} years`}
                                        </p>
                                   )}

                                   {pandit.bio && (
                                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                             {i18n.language === 'hi' ? pandit.bioHindi : pandit.bio}
                                        </p>
                                   )}

                                   <div className="space-y-2 text-sm">
                                        {pandit.phone && (
                                             <div className="flex items-center gap-2 text-gray-600">
                                                  <Phone className="w-4 h-4 text-divine-gold" />
                                                  <span>{pandit.phone}</span>
                                             </div>
                                        )}
                                        {pandit.email && (
                                             <div className="flex items-center gap-2 text-gray-600">
                                                  <Mail className="w-4 h-4 text-divine-gold" />
                                                  <span className="text-xs break-all">{pandit.email}</span>
                                             </div>
                                        )}
                                        {pandit.temple && (
                                             <div className="flex items-center gap-2 text-gray-600">
                                                  <MapPin className="w-4 h-4 text-divine-gold" />
                                                  <span className="text-xs">
                                                       {i18n.language === 'hi' 
                                                            ? pandit.temple.nameHindi 
                                                            : pandit.temple.name}
                                                  </span>
                                             </div>
                                        )}
                                   </div>

                                   {pandit.isAvailable && (
                                        <button className="btn-primary w-full mt-4">
                                             {i18n.language === 'hi' ? 'बुक करें' : 'Book Now'}
                                        </button>
                                   )}
                              </div>
                         ))}
                    </div>
               )}
          </div>
     );
}

