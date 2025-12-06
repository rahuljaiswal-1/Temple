import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Temple from '../models/Temple.js';
import Event from '../models/Event.js';

dotenv.config();

async function seedEvents() {
     try {
          await mongoose.connect(process.env.MONGODB_URI);
          console.log('Connected to MongoDB');

          // Get all temples
          const temples = await Temple.find();
          if (temples.length === 0) {
               console.log('No temples found. Please run seedTemples.js first');
               process.exit(1);
          }

          // Clear existing events
          await Event.deleteMany({});
          console.log('Cleared existing events');

          // Get specific temples
          const shivMandir = temples.find(t => t.name === 'Shiv Mandir');
          const abhishekMandir = temples.find(t => t.name === 'Abhishek Shiv Poojan');
          const sundarkand = temples.find(t => t.name === 'Sundarkand');
          const hanumanMandir = temples.find(t => t.name === 'Hanuman Mandir');
          const mataMandir = temples.find(t => t.name === 'Mata Mandir');
          const maharudra = temples.find(t => t.name === 'Maharudra Yagya');
          const moniBaba = temples.find(t => t.name === 'Moni Baba Ashram');

          const events = [
               // Shiv Mandir Events
               {
                    temple: shivMandir?._id,
                    title: 'Bhasma Aarti',
                    titleHindi: ' आरती',
                    description: 'Sacred Bhasma Aarti of Lord Shiva',
                    descriptionHindi: 'भगवान शिव की पवित्र भस्म आरती',
                    eventType: 'puja',
                    date: new Date('2024-12-20'),
                    startTime: '04:00 AM',
                    endTime: '05:00 AM',
                    maxAttendees: 100,
                    currentAttendees: 0,
                    price: 500,
                    isActive: true
               },
               {
                    temple: shivMandir?._id,
                    title: 'Rudrabhishek',
                    titleHindi: 'रुद्राभिषेक',
                    description: 'Special Rudrabhishek puja',
                    descriptionHindi: 'विशेष रुद्राभिषेक पूजा',
                    eventType: 'puja',
                    date: new Date('2024-12-21'),
                    startTime: '06:00 AM',
                    endTime: '08:00 AM',
                    maxAttendees: 50,
                    currentAttendees: 0,
                    price: 1100,
                    isActive: true
               },
               {
                    temple: shivMandir?._id,
                    title: 'Shringar Aarti',
                    titleHindi: 'श्रृंगार आरती',
                    description: 'Morning Shringar Aarti',
                    descriptionHindi: 'प्रातः श्रृंगार आरती',
                    eventType: 'puja',
                    date: new Date('2024-12-22'),
                    startTime: '07:00 AM',
                    endTime: '08:00 AM',
                    maxAttendees: 80,
                    currentAttendees: 0,
                    price: 300,
                    isActive: true
               },
               {
                    temple: shivMandir?._id,
                    title: 'Sandhya Aarti',
                    titleHindi: 'संध्या आरती',
                    description: 'Evening Sandhya Aarti',
                    descriptionHindi: 'संध्या आरती',
                    eventType: 'puja',
                    date: new Date('2024-12-23'),
                    startTime: '07:00 PM',
                    endTime: '08:00 PM',
                    maxAttendees: 100,
                    currentAttendees: 0,
                    price: 200,
                    isActive: true
               },
               {
                    temple: shivMandir?._id,
                    title: 'Shayan Aarti',
                    titleHindi: 'शयन आरती',
                    description: 'Night Shayan Aarti',
                    descriptionHindi: 'रात्रि शयन आरती',
                    eventType: 'puja',
                    date: new Date('2024-12-24'),
                    startTime: '10:00 PM',
                    endTime: '11:00 PM',
                    maxAttendees: 60,
                    currentAttendees: 0,
                    price: 250,
                    isActive: true
               },

               // Abhishek Shiv Poojan Events
               {
                    temple: abhishekMandir?._id,
                    title: 'Laghu Rudrabhishek',
                    titleHindi: 'लघु रुद्राभिषेक',
                    description: 'Small Rudrabhishek ceremony',
                    descriptionHindi: 'लघु रुद्राभिषेक समारोह',
                    eventType: 'puja',
                    date: new Date('2024-12-20'),
                    startTime: '08:00 AM',
                    endTime: '09:30 AM',
                    maxAttendees: 30,
                    currentAttendees: 0,
                    price: 551,
                    isActive: true
               },
               {
                    temple: abhishekMandir?._id,
                    title: 'Maha Rudrabhishek',
                    titleHindi: 'महा रुद्राभिषेक',
                    description: 'Grand Rudrabhishek ceremony',
                    descriptionHindi: 'महा रुद्राभिषेक समारोह',
                    eventType: 'puja',
                    date: new Date('2024-12-25'),
                    startTime: '06:00 AM',
                    endTime: '10:00 AM',
                    maxAttendees: 50,
                    currentAttendees: 0,
                    price: 2100,
                    isActive: true
               },

               // Sundarkand Events
               {
                    temple: sundarkand?._id,
                    title: 'Sundarkand Path',
                    titleHindi: 'सुंदरकांड पाठ',
                    description: 'Complete Sundarkand recitation',
                    descriptionHindi: 'संपूर्ण सुंदरकांड पाठ',
                    eventType: 'puja',
                    date: new Date('2024-12-21'),
                    startTime: '06:00 PM',
                    endTime: '08:00 PM',
                    maxAttendees: 75,
                    currentAttendees: 0,
                    price: 501,
                    isActive: true
               },
               {
                    temple: sundarkand?._id,
                    title: 'Hanuman Chalisa Path',
                    titleHindi: 'हनुमान चालीसा पाठ',
                    description: '108 times Hanuman Chalisa',
                    descriptionHindi: '108 बार हनुमान चालीसा',
                    eventType: 'puja',
                    date: new Date('2024-12-26'),
                    startTime: '05:00 AM',
                    endTime: '09:00 AM',
                    maxAttendees: 50,
                    currentAttendees: 0,
                    price: 1100,
                    isActive: true
               },

               // Hanuman Mandir Events
               {
                    temple: hanumanMandir?._id,
                    title: 'Hanuman Puja',
                    titleHindi: 'हनुमान पूजा',
                    description: 'Special Hanuman worship',
                    descriptionHindi: 'विशेष हनुमान पूजा',
                    eventType: 'puja',
                    date: new Date('2024-12-24'),
                    startTime: '06:00 AM',
                    endTime: '07:30 AM',
                    maxAttendees: 60,
                    currentAttendees: 0,
                    price: 251,
                    isActive: true
               },
               {
                    temple: hanumanMandir?._id,
                    title: 'Mangalvar Special Puja',
                    titleHindi: 'मंगलवार विशेष पूजा',
                    description: 'Tuesday special worship',
                    descriptionHindi: 'मंगलवार विशेष पूजा',
                    eventType: 'puja',
                    date: new Date('2024-12-24'),
                    startTime: '07:00 AM',
                    endTime: '09:00 AM',
                    maxAttendees: 80,
                    currentAttendees: 0,
                    price: 501,
                    isActive: true
               },

               // Mata Mandir Events
               {
                    temple: mataMandir?._id,
                    title: 'Mata Ki Aarti',
                    titleHindi: 'माता की आरती',
                    description: 'Divine Mata Aarti',
                    descriptionHindi: 'दिव्य माता आरती',
                    eventType: 'puja',
                    date: new Date('2024-12-22'),
                    startTime: '06:00 AM',
                    endTime: '07:00 AM',
                    maxAttendees: 70,
                    currentAttendees: 0,
                    price: 201,
                    isActive: true
               },
               {
                    temple: mataMandir?._id,
                    title: 'Navratri Special Puja',
                    titleHindi: 'नवरात्रि विशेष पूजा',
                    description: 'Special Navratri worship',
                    descriptionHindi: 'नवरात्रि विशेष पूजा',
                    eventType: 'special',
                    date: new Date('2024-12-28'),
                    startTime: '06:00 AM',
                    endTime: '12:00 PM',
                    maxAttendees: 100,
                    currentAttendees: 0,
                    price: 1100,
                    isActive: true
               },
               {
                    temple: mataMandir?._id,
                    title: 'Durga Saptashati Path',
                    titleHindi: 'दुर्गा सप्तशती पाठ',
                    description: 'Complete Durga Saptashati recitation',
                    descriptionHindi: 'संपूर्ण दुर्गा सप्तशती पाठ',
                    eventType: 'puja',
                    date: new Date('2024-12-29'),
                    startTime: '08:00 AM',
                    endTime: '12:00 PM',
                    maxAttendees: 50,
                    currentAttendees: 0,
                    price: 2100,
                    isActive: true
               },

               // Maharudra Yagya Events
               {
                    temple: maharudra?._id,
                    title: 'Maharudra Yagya',
                    titleHindi: 'महारुद्र यज्ञ',
                    description: 'Grand Maharudra Yagya ceremony',
                    descriptionHindi: 'महान महारुद्र यज्ञ समारोह',
                    eventType: 'special',
                    date: new Date('2024-12-30'),
                    startTime: '06:00 AM',
                    endTime: '02:00 PM',
                    maxAttendees: 100,
                    currentAttendees: 0,
                    price: 5100,
                    isActive: true
               },
               {
                    temple: maharudra?._id,
                    title: 'Laghu Rudra Yagya',
                    titleHindi: 'लघु रुद्र यज्ञ',
                    description: 'Small Rudra Yagya',
                    descriptionHindi: 'लघु रुद्र यज्ञ',
                    eventType: 'puja',
                    date: new Date('2024-12-27'),
                    startTime: '08:00 AM',
                    endTime: '11:00 AM',
                    maxAttendees: 50,
                    currentAttendees: 0,
                    price: 2100,
                    isActive: true
               },

               // Moni Baba Ashram Events
               {
                    temple: moniBaba?._id,
                    title: 'Satsang & Bhajan',
                    titleHindi: 'सत्संग और भजन',
                    description: 'Evening Satsang and Bhajan',
                    descriptionHindi: 'संध्या सत्संग और भजन',
                    eventType: 'bhajan',
                    date: new Date('2024-12-21'),
                    startTime: '06:00 PM',
                    endTime: '08:00 PM',
                    maxAttendees: 100,
                    currentAttendees: 0,
                    price: 0,
                    foodCount: true,
                    isActive: true
               },
               {
                    temple: moniBaba?._id,
                    title: 'Saturday Bhajan',
                    titleHindi: 'शनिवार भजन',
                    description: 'Special Saturday Bhajan with Prasad',
                    descriptionHindi: 'प्रसाद के साथ विशेष शनिवार भजन',
                    eventType: 'bhajan',
                    date: new Date('2024-12-21'),
                    startTime: '05:00 PM',
                    endTime: '08:00 PM',
                    maxAttendees: 150,
                    currentAttendees: 0,
                    price: 0,
                    foodCount: true,
                    isActive: true
               },
               {
                    temple: moniBaba?._id,
                    title: 'Chaturmas Stay',
                    titleHindi: 'चातुर्मास प्रवास',
                    description: 'Spiritual retreat during Chaturmas',
                    descriptionHindi: 'चातुर्मास के दौरान आध्यात्मिक विश्राम',
                    eventType: 'chaturmas',
                    date: new Date('2024-12-25'),
                    startTime: '12:00 AM',
                    endTime: '11:59 PM',
                    maxAttendees: 30,
                    currentAttendees: 0,
                    price: 0,
                    requiresApproval: true,
                    isActive: true
               },
               {
                    temple: moniBaba?._id,
                    title: 'Morning Meditation',
                    titleHindi: 'प्रातः ध्यान',
                    description: 'Guided morning meditation session',
                    descriptionHindi: 'निर्देशित प्रातः ध्यान सत्र',
                    eventType: 'other',
                    date: new Date('2024-12-23'),
                    startTime: '05:00 AM',
                    endTime: '06:30 AM',
                    maxAttendees: 50,
                    currentAttendees: 0,
                    price: 0,
                    isActive: true
               }
          ];

          // Filter out events with undefined temple IDs
          const validEvents = events.filter(event => event.temple);

          await Event.insertMany(validEvents);
          console.log('Seeded events successfully');
          console.log('Total events added:', validEvents.length);

          process.exit(0);
     } catch (error) {
          console.error('Seed error:', error);
          process.exit(1);
     }
}

seedEvents();
