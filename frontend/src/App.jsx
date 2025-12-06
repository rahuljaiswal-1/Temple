import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import Temples from './pages/Temples';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Bookings from './pages/Bookings';
import Donations from './pages/Donations';
import Pandits from './pages/Pandits';
import Login from './pages/Login';
import Register from './pages/Register';
import { DarkModeProvider } from './contexts/DarkModeContext';
import Dashboard from './pages/admin/Dashboard';
import AdminEvents from './pages/admin/Events';
import AdminBookings from './pages/admin/Bookings';
import AdminReports from './pages/admin/Reports';
import AdminTemples from './pages/admin/Temples';
import SuperAdminDashboard from './pages/super-admin/Dashboard';
import SuperAdminUsers from './pages/super-admin/Users';
import SuperAdminAdmins from './pages/super-admin/Admins';
import SuperAdminSettings from './pages/super-admin/Settings';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
     return (
          <DarkModeProvider>
               <BrowserRouter>
                    <Toaster position="top-right" />
                    <Routes>
                         <Route path="/" element={<Layout />}>
                              <Route index element={<Home />} />
                              <Route path="temples" element={<Temples />} />
                              <Route path="events" element={<Events />} />
                              <Route path="events/:id" element={<EventDetail />} />
                              <Route path="bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
                              <Route path="donations" element={<Donations />} />
                              <Route path="pandits" element={<Pandits />} />
                              <Route path="login" element={<Login />} />
                              <Route path="register" element={<Register />} />
                         </Route>

                    {/* Admin Routes */}
                    <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
                         <Route index element={<Dashboard />} />
                         <Route path="events" element={<AdminEvents />} />
                         <Route path="bookings" element={<AdminBookings />} />
                         <Route path="temples" element={<AdminTemples />} />
                         <Route path="reports" element={<AdminReports />} />
                    </Route>

                    {/* Super Admin Routes */}
                    <Route path="/super-admin" element={<ProtectedRoute superAdminOnly><AdminLayout /></ProtectedRoute>}>
                         <Route index element={<SuperAdminDashboard />} />
                         <Route path="events" element={<AdminEvents />} />
                         <Route path="bookings" element={<AdminBookings />} />
                         <Route path="temples" element={<AdminTemples />} />
                         <Route path="reports" element={<AdminReports />} />
                         <Route path="users" element={<SuperAdminUsers />} />
                         <Route path="admins" element={<SuperAdminAdmins />} />
                         <Route path="settings" element={<SuperAdminSettings />} />
                    </Route>
                    </Routes>
               </BrowserRouter>
          </DarkModeProvider>
     );
}

export default App;
