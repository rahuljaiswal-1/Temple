import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

async function createAdmins() {
     try {
          await mongoose.connect(process.env.MONGODB_URI);
          console.log('Connected to MongoDB');

          // Super Admin User
          const superAdminData = {
               name: 'Super Admin',
               email: 'superadmin@temple.com',
               phone: '+91-9999999999',
               password: 'superadmin123',
               role: 'super_admin',
               isActive: true
          };

          // Admin User
          const adminData = {
               name: 'Admin User',
               email: 'admin@temple.com',
               phone: '+91-8888888888',
               password: 'admin123',
               role: 'admin',
               isActive: true
          };

          // Create Super Admin
          const existingSuperAdmin = await User.findOne({ email: superAdminData.email });
          if (existingSuperAdmin) {
               console.log('Super Admin already exists:', superAdminData.email);
          } else {
               await User.create(superAdminData);
               console.log('\n✅ Super Admin created successfully!');
               console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
               console.log('👑 SUPER ADMIN CREDENTIALS:');
               console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
               console.log('Email:    ', superAdminData.email);
               console.log('Password: ', superAdminData.password);
               console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
          }

          // Create Admin
          const existingAdmin = await User.findOne({ email: adminData.email });
          if (existingAdmin) {
               console.log('Admin already exists:', adminData.email);
          } else {
               await User.create(adminData);
               console.log('✅ Admin created successfully!');
               console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
               console.log('👤 ADMIN CREDENTIALS:');
               console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
               console.log('Email:    ', adminData.email);
               console.log('Password: ', adminData.password);
               console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
          }

          console.log('✨ All admin users are ready!');
          console.log('You can now login to test the admin panels.\n');

          process.exit(0);
     } catch (error) {
          console.error('Error:', error);
          process.exit(1);
     }
}

createAdmins();
