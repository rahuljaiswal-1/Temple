import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Shield, Building2 } from 'lucide-react';

export default function SuperAdminAdmins() {
     const [admins, setAdmins] = useState([]);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          fetchAdmins();
     }, []);

     const fetchAdmins = async () => {
          try {
               const { data } = await api.get('/users?role=admin');
               setAdmins(data);
          } catch (error) {
               toast.error('Failed to fetch admins');
          } finally {
               setLoading(false);
          }
     };

     if (loading) {
          return <div className="text-center py-8">Loading...</div>;
     }

     return (
          <div>
               <div className="mb-6">
                    <h1 className="text-3xl font-bold">Admin Management</h1>
                    <p className="text-gray-600 mt-2">
                         Manage admin users and their temple access
                    </p>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {admins.map((admin) => (
                         <div key={admin._id} className="card">
                              <div className="flex items-center space-x-3 mb-4">
                                   <Shield className="text-blue-600" size={24} />
                                   <div>
                                        <h3 className="font-bold text-lg">{admin.name}</h3>
                                        <p className="text-sm text-gray-600">{admin.email}</p>
                                   </div>
                              </div>

                              <div className="mb-4">
                                   <p className="text-sm font-medium mb-2">Temple Access:</p>
                                   {admin.templeAccess && admin.templeAccess.length > 0 ? (
                                        <div className="space-y-1">
                                             {admin.templeAccess.map((temple) => (
                                                  <div
                                                       key={temple._id || temple}
                                                       className="flex items-center space-x-2 text-sm text-gray-600"
                                                  >
                                                       <Building2 size={16} />
                                                       <span>{temple.name || temple}</span>
                                                  </div>
                                             ))}
                                        </div>
                                   ) : (
                                        <p className="text-sm text-gray-500 italic">
                                             No temple access assigned
                                        </p>
                                   )}
                              </div>

                              <div className="flex items-center justify-between pt-4 border-t">
                                   <span
                                        className={`px-2 py-1 rounded text-xs ${
                                             admin.isActive
                                                  ? 'bg-green-100 text-green-800'
                                                  : 'bg-red-100 text-red-800'
                                        }`}
                                   >
                                        {admin.isActive ? 'Active' : 'Inactive'}
                                   </span>
                                   <a
                                        href={`/super-admin/users`}
                                        className="text-primary hover:underline text-sm"
                                   >
                                        Manage →
                                   </a>
                              </div>
                         </div>
                    ))}

                    {admins.length === 0 && (
                         <div className="col-span-full text-center py-12">
                              <Shield className="mx-auto text-gray-400 mb-4" size={48} />
                              <p className="text-gray-600">No admins found</p>
                              <a
                                   href="/super-admin/users"
                                   className="text-primary hover:underline mt-2 inline-block"
                              >
                                   Create an admin user
                              </a>
                         </div>
                    )}
               </div>
          </div>
     );
}

