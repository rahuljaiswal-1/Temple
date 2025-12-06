import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Building2, Image, X } from 'lucide-react';

// Import all mandir images
import mandir1 from '../../mandir/1.jpg';
import mandir2 from '../../mandir/2.jpg';
import mandir3 from '../../mandir/3.jpg';
import mandir4 from '../../mandir/4.jpg';
import mandir5 from '../../mandir/5.jpg';
import mandir6 from '../../mandir/6.jpg';
import mandir8 from '../../mandir/8.jpg';
import mandir9 from '../../mandir/9.jpg';

const mandirImages = [
     { index: 0, src: mandir1, name: 'Image 1' },
     { index: 1, src: mandir2, name: 'Image 2' },
     { index: 2, src: mandir3, name: 'Image 3' },
     { index: 3, src: mandir4, name: 'Image 4' },
     { index: 4, src: mandir5, name: 'Image 5' },
     { index: 5, src: mandir6, name: 'Image 6' },
     { index: 6, src: mandir8, name: 'Image 8' },
     { index: 7, src: mandir9, name: 'Image 9' }
];

export default function AdminTemples() {
     const [temples, setTemples] = useState([]);
     const [showForm, setShowForm] = useState(false);
     const [editingTemple, setEditingTemple] = useState(null);
     const [showImageSelector, setShowImageSelector] = useState(false);
     const [selectedTempleForImages, setSelectedTempleForImages] = useState(null);
     const [selectedImageIndices, setSelectedImageIndices] = useState([]);
     const [formData, setFormData] = useState({
          name: '',
          nameHindi: '',
          type: 'temple',
          description: '',
          descriptionHindi: '',
          address: '',
          phone: '',
          email: '',
          image: '',
          settings: {
               allowBookings: true,
               allowDonations: true,
               maxBookingsPerSlot: 50
          }
     });

     useEffect(() => {
          fetchTemples();
     }, []);

     const fetchTemples = async () => {
          try {
               const { data } = await api.get('/temples');
               setTemples(data);
          } catch (error) {
               toast.error('Failed to fetch temples');
          }
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          try {
               if (editingTemple) {
                    await api.put(`/temples/${editingTemple._id}`, formData);
                    toast.success('Temple updated successfully');
               } else {
                    await api.post('/temples', formData);
                    toast.success('Temple created successfully');
               }
               setShowForm(false);
               setEditingTemple(null);
               resetForm();
               fetchTemples();
          } catch (error) {
               toast.error(error.response?.data?.message || 'Failed to save temple');
          }
     };

     const handleEdit = (temple) => {
          setEditingTemple(temple);
          setFormData({
               name: temple.name || '',
               nameHindi: temple.nameHindi || '',
               type: temple.type || 'temple',
               description: temple.description || '',
               descriptionHindi: temple.descriptionHindi || '',
               address: temple.address || '',
               phone: temple.phone || '',
               email: temple.email || '',
               image: temple.image || '',
               assignedMandirImages: temple.assignedMandirImages || [],
               settings: {
                    allowBookings: temple.settings?.allowBookings ?? true,
                    allowDonations: temple.settings?.allowDonations ?? true,
                    maxBookingsPerSlot: temple.settings?.maxBookingsPerSlot || 50
               }
          });
          setShowForm(true);
     };

     const openImageSelector = (temple) => {
          setSelectedTempleForImages(temple);
          setSelectedImageIndices(temple.assignedMandirImages || []);
          setShowImageSelector(true);
     };

     const toggleImageSelection = (index) => {
          setSelectedImageIndices(prev => {
               if (prev.includes(index)) {
                    return prev.filter(i => i !== index);
               } else {
                    return [...prev, index];
               }
          });
     };

     const saveImageAssignment = async () => {
          try {
               await api.put(`/temples/${selectedTempleForImages._id}`, {
                    assignedMandirImages: selectedImageIndices
               });
               toast.success('Images assigned successfully');
               setShowImageSelector(false);
               setSelectedTempleForImages(null);
               setSelectedImageIndices([]);
               fetchTemples();
          } catch (error) {
               toast.error('Failed to assign images');
          }
     };

     const handleDelete = async (id) => {
          if (!window.confirm('Are you sure you want to delete this temple?')) {
               return;
          }
          try {
               await api.put(`/temples/${id}`, { isActive: false });
               toast.success('Temple deleted successfully');
               fetchTemples();
          } catch (error) {
               toast.error('Failed to delete temple');
          }
     };

     const resetForm = () => {
          setFormData({
               name: '',
               nameHindi: '',
               type: 'temple',
               description: '',
               descriptionHindi: '',
               address: '',
               phone: '',
               email: '',
               image: '',
               settings: {
                    allowBookings: true,
                    allowDonations: true,
                    maxBookingsPerSlot: 50
               }
          });
     };

     return (
          <div>
               <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Manage Temples</h1>
                    <button
                         onClick={() => {
                              setShowForm(!showForm);
                              setEditingTemple(null);
                              resetForm();
                         }}
                         className="btn-primary flex items-center space-x-2"
                    >
                         <Plus size={20} />
                         <span>{showForm ? 'Cancel' : 'Add Temple'}</span>
                    </button>
               </div>

               {showForm && (
                    <div className="card mb-6">
                         <h2 className="text-xl font-bold mb-4">
                              {editingTemple ? 'Edit Temple' : 'Create New Temple'}
                         </h2>
                         <form onSubmit={handleSubmit} className="space-y-4">
                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Name (English)
                                        </label>
                                        <input
                                             type="text"
                                             required
                                             value={formData.name}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       name: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Name (Hindi)
                                        </label>
                                        <input
                                             type="text"
                                             required
                                             value={formData.nameHindi}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       nameHindi: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="block text-sm font-medium mb-2">
                                        Type
                                   </label>
                                   <select
                                        value={formData.type}
                                        onChange={(e) =>
                                             setFormData({
                                                  ...formData,
                                                  type: e.target.value
                                             })
                                        }
                                        className="w-full px-4 py-2 border rounded-lg"
                                   >
                                        <option value="temple">Temple</option>
                                        <option value="ashram">Ashram</option>
                                        
                                        {/* <option value="other">Other</option>
                                        <option value="communityCenter">Community Center</option>
                                        <option value="school">School</option>
                                        <option value="hospital">Hospital</option>
                                        <option value="charity">Charity</option>
                                        <option value="culturalCenter">Cultural Center</option> */}
                                   
                                   </select>
                              </div>

                              <div>
                                   <label className="block text-sm font-medium mb-2">
                                        Address
                                   </label>
                                   <textarea
                                        required
                                        value={formData.address}
                                        onChange={(e) =>
                                             setFormData({
                                                  ...formData,
                                                  address: e.target.value
                                             })
                                        }
                                        className="w-full px-4 py-2 border rounded-lg"
                                        rows="2"
                                   />
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Phone
                                        </label>
                                        <input
                                             type="tel"
                                             value={formData.phone}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       phone: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Email
                                        </label>
                                        <input
                                             type="email"
                                             value={formData.email}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       email: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="block text-sm font-medium mb-2">
                                        Image URL
                                   </label>
                                   <input
                                        type="url"
                                        value={formData.image}
                                        onChange={(e) =>
                                             setFormData({
                                                  ...formData,
                                                  image: e.target.value
                                             })
                                        }
                                        className="w-full px-4 py-2 border rounded-lg"
                                   />
                              </div>

                              <div className="flex space-x-4">
                                   <button type="submit" className="btn-primary">
                                        {editingTemple ? 'Update' : 'Create'}
                                   </button>
                                   <button
                                        type="button"
                                        onClick={() => {
                                             setShowForm(false);
                                             setEditingTemple(null);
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

               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {temples.map((temple) => (
                         <div key={temple._id} className="card">
                              <div className="flex items-start justify-between mb-4">
                                   <div className="flex items-center space-x-3">
                                        <Building2 className="text-primary" size={24} />
                                        <div>
                                             <h3 className="font-bold text-lg">
                                                  {temple.name}
                                             </h3>
                                             <p className="text-sm text-gray-600">
                                                  {temple.nameHindi}
                                             </p>
                                        </div>
                                   </div>
                              </div>

                              <p className="text-sm text-gray-600 mb-2">
                                   {temple.address}
                              </p>
                              {temple.phone && (
                                   <p className="text-sm text-gray-600 mb-2">
                                        📞 {temple.phone}
                                   </p>
                              )}

                              {temple.assignedMandirImages && temple.assignedMandirImages.length > 0 && (
                                   <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mb-2">
                                        <p className="text-xs text-amber-800">
                                             📷 {temple.assignedMandirImages.length} mandir image{temple.assignedMandirImages.length !== 1 ? 's' : ''} assigned
                                        </p>
                                   </div>
                              )}

                              <div className="flex flex-col space-y-2 mt-4">
                                   <button
                                        onClick={() => openImageSelector(temple)}
                                        className="w-full btn-primary flex items-center justify-center space-x-2"
                                   >
                                        <Image size={16} />
                                        <span>{temple.assignedMandirImages?.length > 0 ? 'Edit Images' : 'Assign Images'}</span>
                                   </button>
                                   <div className="flex space-x-2">
                                        <button
                                             onClick={() => handleEdit(temple)}
                                             className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                                        >
                                             <Edit size={16} />
                                             <span>Edit</span>
                                        </button>
                                        <button
                                             onClick={() => handleDelete(temple._id)}
                                             className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center justify-center space-x-2"
                                        >
                                             <Trash2 size={16} />
                                             <span>Delete</span>
                                        </button>
                                   </div>
                              </div>
                         </div>
                    ))}
               </div>

               {/* Image Selector Modal */}
               {showImageSelector && selectedTempleForImages && (
                    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
                         <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                              <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
                                   <div>
                                        <h2 className="text-2xl font-bold">Assign Mandir Images</h2>
                                        <p className="text-gray-600">
                                             Select images for: <strong>{selectedTempleForImages.name}</strong>
                                        </p>
                                   </div>
                                   <button
                                        onClick={() => {
                                             setShowImageSelector(false);
                                             setSelectedTempleForImages(null);
                                             setSelectedImageIndices([]);
                                        }}
                                        className="text-gray-500 hover:text-gray-700"
                                   >
                                        <X size={24} />
                                   </button>
                              </div>

                              <div className="p-6">
                                   <p className="text-sm text-gray-600 mb-4">
                                        Click on images to select/deselect. Selected images will be shown on the temple page.
                                   </p>
                                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                        {mandirImages.map((img) => {
                                             const isSelected = selectedImageIndices.includes(img.index);
                                             return (
                                                  <div
                                                       key={img.index}
                                                       onClick={() => toggleImageSelection(img.index)}
                                                       className={`relative cursor-pointer rounded-lg overflow-hidden border-4 transition-all ${
                                                            isSelected 
                                                                 ? 'border-divine-gold ring-4 ring-divine-gold ring-opacity-50' 
                                                                 : 'border-gray-300 hover:border-divine-gold'
                                                       }`}
                                                  >
                                                       <img
                                                            src={img.src}
                                                            alt={img.name}
                                                            className="w-full h-48 object-cover"
                                                       />
                                                       {isSelected && (
                                                            <div className="absolute top-2 right-2 bg-divine-gold text-white rounded-full p-2">
                                                                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                                 </svg>
                                                            </div>
                                                       )}
                                                       <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-2 text-sm text-center">
                                                            {img.name}
                                                       </div>
                                                  </div>
                                             );
                                        })}
                                   </div>

                                   <div className="flex justify-between items-center">
                                        <p className="text-sm text-gray-600">
                                             {selectedImageIndices.length} image{selectedImageIndices.length !== 1 ? 's' : ''} selected
                                        </p>
                                        <div className="flex space-x-3">
                                             <button
                                                  onClick={() => {
                                                       setShowImageSelector(false);
                                                       setSelectedTempleForImages(null);
                                                       setSelectedImageIndices([]);
                                                  }}
                                                  className="btn-secondary"
                                             >
                                                  Cancel
                                             </button>
                                             <button
                                                  onClick={saveImageAssignment}
                                                  className="btn-primary"
                                             >
                                                  Save Assignment
                                             </button>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               )}
          </div>
     );
}

