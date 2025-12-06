import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
     hi: {
          translation: {
               home: 'होम',
               temples: 'मंदिर',
               events: 'कार्यक्रम',
               bookings: 'बुकिंग',
               donations: 'दान',
               login: 'लॉगिन',
               register: 'रजिस्टर',
               logout: 'लॉगआउट',
               admin: 'एडमिन',
               dashboard: 'डैशबोर्ड',
               reports: 'रिपोर्ट',
               bookNow: 'अभी बुक करें',
               donate: 'दान करें',
               viewDetails: 'विवरण देखें',
               attendees: 'उपस्थित',
               foodCount: 'भोजन संख्या',
               amount: 'राशि',
               status: 'स्थिति',
               pending: 'लंबित',
               confirmed: 'पुष्टि',
               cancelled: 'रद्द',
               paid: 'भुगतान',
               failed: 'विफल',
          }
     },
     en: {
          translation: {
               home: 'Home',
               temples: 'Temples',
               events: 'Events',
               bookings: 'Bookings',
               donations: 'Donations',
               login: 'Login',
               register: 'Register',
               logout: 'Logout',
               admin: 'Admin',
               dashboard: 'Dashboard',
               reports: 'Reports',
               bookNow: 'Book Now',
               donate: 'Donate',
               viewDetails: 'View Details',
               attendees: 'Attendees',
               foodCount: 'Food Count',
               amount: 'Amount',
               status: 'Status',
               pending: 'Pending',
               confirmed: 'Confirmed',
               cancelled: 'Cancelled',
               paid: 'Paid',
               failed: 'Failed',
          }
     }
};

i18n
     .use(initReactI18next)
     .init({
          resources,
          lng: 'hi',
          fallbackLng: 'en',
          interpolation: {
               escapeValue: false
          }
     });

export default i18n;
