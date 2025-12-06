import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';

export default function SearchBar({ onSearch }) {
     const { i18n } = useTranslation();
     const [query, setQuery] = useState('');
     const navigate = useNavigate();

     const handleSubmit = (e) => {
          e.preventDefault();
          if (query.trim()) {
               if (onSearch) {
                    onSearch(query);
               } else {
                    navigate(`/search?q=${encodeURIComponent(query)}`);
               }
          }
     };

     return (
          <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
               <div className="relative">
                    <input
                         type="text"
                         value={query}
                         onChange={(e) => setQuery(e.target.value)}
                         placeholder={i18n.language === 'hi' 
                              ? 'पूजा, पंडित, या कार्यक्रम खोजें...' 
                              : 'Search for pooja, pandit, or events...'}
                         className="w-full px-6 py-4 pl-14 bg-white dark:bg-gray-800 border-2 border-divine-gold rounded-full focus:outline-none focus:ring-2 focus:ring-divine-gold text-lg"
                    />
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-divine-gold w-5 h-5" />
                    <button
                         type="submit"
                         className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-divine-gold text-black font-bold rounded-full hover:bg-amber-400 transition"
                    >
                         {i18n.language === 'hi' ? 'खोजें' : 'Search'}
                    </button>
               </div>
          </form>
     );
}

