import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Search, UserPlus, UserX, Shield } from 'lucide-react';

export default function SuperAdminUsers() {
     const [users, setUsers] = useState([]);
     const [showForm, setShowForm] = useState(false);
     const [editingUser, setEditingUser] = useState(null);
     const [searchTerm, setSearchTerm] = useState('');
     const [filterRole, setFilterRole] = useState('');
     const [filterActive, setFilterActive] = useState('');
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          phone: '',
          password: '',
          role: 'user',
          templeAccess: [],
          isActive: true
     });
     const [temples, setTemples] = useState([]);

     useEffect(() => {
          fetchUsers();
          fetchTemples();
     }, [searchTerm, filterRole, filterActive]);

     const fetchUsers = async () => {
          try {
               const params = new URLSearchParams();
               if (searchTerm) params.append('search', searchTerm);
               if (filterRole) params.append('role', filterRole);
               if (filterActive) params.append('isActive', filterActive);

               const { data } = await api.get(`/users?${params.toString()}`);
               setUsers(data);
          } catch (error) {
               toast.error('Failed to fetch users');
          }
     };

     const fetchTemples = async () => {
          try {
               const { data } = await api.get('/temples');
               setTemples(data);
          } catch (error) {
               console.error('Failed to fetch temples');
          }
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          try {
               if (editingUser) {
                    await api.put(`/users/${editingUser._id}`, formData);
                    toast.success('User updated successfully');
               } else {
                    await api.post('/users', formData);
                    toast.success('User created successfully');
               }
               setShowForm(false);
               setEditingUser(null);
               resetForm();
               fetchUsers();
          } catch (error) {
               toast.error(error.response?.data?.message || 'Failed to save user');
          }
     };

     const handleEdit = (user) => {
          setEditingUser(user);
          setFormData({
               name: user.name || '',
               email: user.email || '',
               phone: user.phone || '',
               password: '',
               role: user.role || 'user',
               templeAccess: user.templeAccess?.map(t => t._id || t) || [],
               isActive: user.isActive !== undefined ? user.isActive : true
          });
          setShowForm(true);
     };

     const handleDelete = async (id) => {
          if (!window.confirm('Are you sure you want to deactivate this user?')) {
               return;
          }
          try {
               await api.delete(`/users/${id}`);
               toast.success('User deactivated successfully');
               fetchUsers();
          } catch (error) {
               toast.error('Failed to deactivate user');
          }
     };

     const handleToggleActive = async (user) => {
          try {
               await api.put(`/users/${user._id}`, { isActive: !user.isActive });
               toast.success(`User ${user.isActive ? 'deactivated' : 'activated'}`);
               fetchUsers();
          } catch (error) {
               toast.error('Failed to update user status');
          }
     };

     const resetForm = () => {
          setFormData({
               name: '',
               email: '',
               phone: '',
               password: '',
               role: 'user',
               templeAccess: [],
               isActive: true
          });
     };

     return (
          <div>
               <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">User Management</h1>
                    <button
                         onClick={() => {
                              setShowForm(!showForm);
                              setEditingUser(null);
                              resetForm();
                         }}
                         className="btn-primary flex items-center space-x-2"
                    >
                         <Plus size={20} />
                         <span>{showForm ? 'Cancel' : 'Add User'}</span>
                    </button>
               </div>

               {/* Filters */}
               <div className="card mb-6">
                    <div className="grid md:grid-cols-3 gap-4">
                         <div className="relative">
                              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                              <input
                                   type="text"
                                   placeholder="Search users..."
                                   value={searchTerm}
                                   onChange={(e) => setSearchTerm(e.target.value)}
                                   className="w-full pl-10 pr-4 py-2 border rounded-lg"
                              />
                         </div>
                         <select
                              value={filterRole}
                              onChange={(e) => setFilterRole(e.target.value)}
                              className="px-4 py-2 border rounded-lg"
                         >
                              <option value="">All Roles</option>
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                              <option value="super_admin">Super Admin</option>
                         </select>
                         <select
                              value={filterActive}
                              onChange={(e) => setFilterActive(e.target.value)}
                              className="px-4 py-2 border rounded-lg"
                         >
                              <option value="">All Status</option>
                              <option value="true">Active</option>
                              <option value="false">Inactive</option>
                         </select>
                    </div>
               </div>

               {showForm && (
                    <div className="card mb-6">
                         <h2 className="text-xl font-bold mb-4">
                              {editingUser ? 'Edit User' : 'Create New User'}
                         </h2>
                         <form onSubmit={handleSubmit} className="space-y-4">
                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Name *
                                        </label>
                                        <input
                                             type="text"
                                             required
                                             value={formData.name}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, name: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Email *
                                        </label>
                                        <input
                                             type="email"
                                             required
                                             value={formData.email}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, email: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Phone *
                                        </label>
                                        <input
                                             type="tel"
                                             required
                                             value={formData.phone}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, phone: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Password {!editingUser && '*'}
                                        </label>
                                        <input
                                             type="password"
                                             required={!editingUser}
                                             value={formData.password}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, password: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                             placeholder={editingUser ? 'Leave blank to keep current' : ''}
                                        />
                                   </div>
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Role *
                                        </label>
                                        <select
                                             required
                                             value={formData.role}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, role: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        >
                                             <option value="user">User</option>
                                             <option value="admin">Admin</option>
                                             <option value="super_admin">Super Admin</option>
                                        </select>
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Status
                                        </label>
                                        <select
                                             value={formData.isActive}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       isActive: e.target.value === 'true'
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        >
                                             <option value={true}>Active</option>
                                             <option value={false}>Inactive</option>
                                        </select>
                                   </div>
                              </div>

                              {formData.role === 'admin' && (
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Temple Access (for admins)
                                        </label>
                                        <div className="grid md:grid-cols-3 gap-2 max-h-40 overflow-y-auto border p-3 rounded-lg">
                                             {temples.map((temple) => (
                                                  <label key={temple._id} className="flex items-center space-x-2">
                                                       <input
                                                            type="checkbox"
                                                            checked={formData.templeAccess.includes(temple._id)}
                                                            onChange={(e) => {
                                                                 const newAccess = e.target.checked
                                                                      ? [...formData.templeAccess, temple._id]
                                                                      : formData.templeAccess.filter(
                                                                             (id) => id !== temple._id
                                                                        );
                                                                 setFormData({
                                                                      ...formData,
                                                                      templeAccess: newAccess
                                                                 });
                                                            }}
                                                       />
                                                       <span className="text-sm">{temple.name}</span>
                                                  </label>
                                             ))}
                                        </div>
                                   </div>
                              )}

                              <div className="flex space-x-4">
                                   <button type="submit" className="btn-primary">
                                        {editingUser ? 'Update' : 'Create'}
                                   </button>
                                   <button
                                        type="button"
                                        onClick={() => {
                                             setShowForm(false);
                                             setEditingUser(null);
                                             resetForm();
                                        }}
                                        className="btn-secondary"
                                   >
                                        Cancel
                                   </button>
                              </div>
                         </form>
                    </div>
               )}

               <div className="card overflow-x-auto">
                    <table className="w-full">
                         <thead>
                              <tr className="border-b">
                                   <th className="text-left p-4">Name</th>
                                   <th className="text-left p-4">Email</th>
                                   <th className="text-left p-4">Phone</th>
                                   <th className="text-left p-4">Role</th>
                                   <th className="text-left p-4">Status</th>
                                   <th className="text-left p-4">Actions</th>
                              </tr>
                         </thead>
                         <tbody>
                              {users.map((user) => (
                                   <tr key={user._id} className="border-b hover:bg-gray-50">
                                        <td className="p-4">
                                             <div className="flex items-center space-x-2">
                                                  {user.role === 'super_admin' ? (
                                                       <Shield className="text-yellow-600" size={18} />
                                                  ) : user.role === 'admin' ? (
                                                       <Shield className="text-blue-600" size={18} />
                                                  ) : (
                                                       <UserPlus className="text-gray-400" size={18} />
                                                  )}
                                                  <span className="font-medium">{user.name}</span>
                                             </div>
                                        </td>
                                        <td className="p-4">{user.email}</td>
                                        <td className="p-4">{user.phone}</td>
                                        <td className="p-4">
                                             <span
                                                  className={`px-2 py-1 rounded text-xs ${
                                                       user.role === 'super_admin'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : user.role === 'admin'
                                                            ? 'bg-blue-100 text-blue-800'
                                                            : 'bg-gray-100 text-gray-800'
                                                  }`}
                                             >
                                                  {user.role}
                                             </span>
                                        </td>
                                        <td className="p-4">
                                             <span
                                                  className={`px-2 py-1 rounded text-xs ${
                                                       user.isActive
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-red-100 text-red-800'
                                                  }`}
                                             >
                                                  {user.isActive ? 'Active' : 'Inactive'}
                                             </span>
                                        </td>
                                        <td className="p-4">
                                             <div className="flex space-x-2">
                                                  <button
                                                       onClick={() => handleEdit(user)}
                                                       className="text-blue-600 hover:text-blue-800"
                                                  >
                                                       <Edit size={18} />
                                                  </button>
                                                  <button
                                                       onClick={() => handleToggleActive(user)}
                                                       className="text-gray-600 hover:text-gray-800"
                                                  >
                                                       {user.isActive ? (
                                                            <UserX size={18} />
                                                       ) : (
                                                            <UserPlus size={18} />
                                                       )}
                                                  </button>
                                                  {user.role !== 'super_admin' && (
                                                       <button
                                                            onClick={() => handleDelete(user._id)}
                                                            className="text-red-600 hover:text-red-800"
                                                       >
                                                            <Trash2 size={18} />
                                                       </button>
                                                  )}
                                             </div>
                                        </td>
                                   </tr>
                              ))}
                         </tbody>
                    </table>
               </div>
          </div>
     );
}

