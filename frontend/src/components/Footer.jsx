export default function Footer() {
     return (
          <footer className="bg-gradient-to-r from-black via-amber-950 to-black text-white py-12 mt-16 border-t-4 border-divine-gold">
               <div className="container mx-auto px-4">
                    <div className="text-center">
                         {/* Om Symbol */}
                         <div className="text-6xl mb-6 animate-pulse">🕉️</div>

                         {/* Main Title */}
                         <h3 className="text-3xl font-bold mb-4 divine-text">
                              ॐ नमः शिवाय
                         </h3>

                         {/* Temple Names */}
                         <div className="mb-6">
                              <p className="text-xl font-bold text-divine-gold mb-3">मंदिर बुकिंग सिस्टम</p>
                              <p className="text-amber-200 text-lg max-w-3xl mx-auto leading-relaxed">
                                   मोनी बाबा आश्रम | सुंदरकांड | शिव अभिषेक महारुद्र यज्ञ | चातुर्मास | ग्यारस
                              </p>
                         </div>

                         {/* Divider */}
                         <div className="flex items-center justify-center gap-4 my-6">
                              <div className="h-px w-32 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                              <span className="text-2xl">🔱</span>
                              <div className="h-px w-32 bg-gradient-to-r from-transparent via-divine-gold to-transparent"></div>
                         </div>

                         {/* Copyright */}
                         <p className="text-amber-300 text-lg">
                              © 2025 Temple Booking System | All Rights Reserved
                         </p>
                         <p className="text-amber-400 mt-2 text-sm">
                              🙏 भक्ति और सेवा का पवित्र मंच 🙏
                         </p>

                         {/* Bottom Decorative */}
                         <div className="mt-8 text-4xl">
                              🪔 🕉️ 🪔
                         </div>
                    </div>
               </div>
          </footer>
     );
}
