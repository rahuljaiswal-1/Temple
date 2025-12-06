import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Temple from '../models/Temple.js';

dotenv.config();

const temples = [
     {
          name: 'Shiv Mandir',
          nameHindi: 'शिव मंदिर',
          type: 'temple',
          description: 'Sacred Shiv temple for Lord Shiva worship',
          descriptionHindi: 'भगवान शिव की पूजा के लिए पवित्र शिव मंदिर',
          address: 'Temple Road, City',
          phone: '+91-9876543210',
          email: 'shiv@temple.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 100
          }
     },
     {
          name: 'Abhishek Shiv Poojan',
          nameHindi: 'अभिषेक शिव पूजन',
          type: 'temple',
          description: 'Special Shiv Abhishek and poojan ceremonies',
          descriptionHindi: 'विशेष शिव अभिषेक और पूजन समारोह',
          address: 'Temple Complex, City',
          phone: '+91-8305440428',
          email: 'rahuljaiswal8240@gmail.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 50
          }
     },
     {
          name: 'Sundarkand',
          nameHindi: 'सुंदरकांड',
          type: 'temple',
          description: 'Sundarkand recitation and prayers',
          descriptionHindi: 'सुंदरकांड पाठ और प्रार्थना',
          address: 'Main Street, City',
          phone: '+917477091868-8305440428',
          email: ',rahuljaiswal8240@gmail.com , sundarkand@temple.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 75
          }
     },
     {
          name: 'Moni Baba Ashram',
          nameHindi: 'मोनी बाबा आश्रम',
          type: 'ashram',
          description: 'Peaceful ashram for spiritual retreat',
          descriptionHindi: 'आध्यात्मिक विश्राम के लिए शांतिपूर्ण आश्रम',
          address: 'Ashram Road, City',
          phone: '+91-7477091868',
          email: 'monibaba@ashram.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 30
          }
     },
     {
          name: 'Maharudra Yagya',
          nameHindi: 'महारुद्र यज्ञ',
          type: 'temple',
          description: 'Maharudra Yagya ceremonies and rituals',
          descriptionHindi: 'महारुद्र यज्ञ समारोह और अनुष्ठान',
          address: 'Yagya Bhawan, City',
          phone: '+91-8305440428',
          email: 'maharudra@temple.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 100
          }
     },
     {
          name: 'Hanuman Mandir',
          nameHindi: 'हनुमान मंदिर',
          type: 'temple',
          description: 'Sacred temple of Lord Hanuman',
          descriptionHindi: 'भगवान हनुमान का पवित्र मंदिर',
          address: 'Hanuman Chowk, City',
          phone: '+91-7477091868',
          email: 'hanuman@temple.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 80
          }
     },
     {
          name: 'Mata Mandir',
          nameHindi: 'माता मंदिर',
          type: 'temple',
          description: 'Divine temple of Goddess Mata',
          descriptionHindi: 'देवी माता का दिव्य मंदिर',
          address: 'Mata Chowk, City',
          phone: '+91-7477091868',
          email: 'mata@temple.com',
          isActive: true,
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 70
          }
     }
];

async function seedTemples() {
     try {
          await mongoose.connect(process.env.MONGODB_URI);
          console.log('Connected to MongoDB');

          await Temple.deleteMany({});
          console.log('Cleared existing temples');

          await Temple.insertMany(temples);
          console.log('Seeded temples successfully');
          console.log('Total temples added:', temples.length);

          process.exit(0);
     } catch (error) {
          console.error('Seed error:', error);
          process.exit(1);
     }
}

seedTemples();
