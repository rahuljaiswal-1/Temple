import { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, Calendar, Clock } from 'lucide-react';

export default function AdminEvents() {
     const [events, setEvents] = useState([]);
     const [temples, setTemples] = useState([]);
     const [showForm, setShowForm] = useState(false);
     const [editingEvent, setEditingEvent] = useState(null);
     const [formData, setFormData] = useState({
          temple: '',
          title: '',
          titleHindi: '',
          description: '',
          descriptionHindi: '',
          eventType: 'puja',
          date: '',
          startTime: '',
          endTime: '',
          maxAttendees: 100,
          requiresApproval: false,
          price: 0,
          foodCount: false,
          isRecurring: false
     });

     useEffect(() => {
          fetchEvents();
          fetchTemples();
     }, []);

     const fetchEvents = async () => {
          try {
               const { data } = await api.get('/events');
               setEvents(data);
          } catch (error) {
               toast.error('Failed to fetch events');
          }
     };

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
               if (editingEvent) {
                    await api.put(`/events/${editingEvent._id}`, formData);
                    toast.success('Event updated successfully');
               } else {
                    await api.post('/events', formData);
                    toast.success('Event created successfully');
               }
               setShowForm(false);
               setEditingEvent(null);
               resetForm();
               fetchEvents();
          } catch (error) {
               toast.error(error.response?.data?.message || 'Failed to save event');
          }
     };

     const handleEdit = (event) => {
          setEditingEvent(event);
          setFormData({
               temple: event.temple?._id || event.temple || '',
               title: event.title || '',
               titleHindi: event.titleHindi || '',
               description: event.description || '',
               descriptionHindi: event.descriptionHindi || '',
               eventType: event.eventType || 'puja',
               date: event.date ? new Date(event.date).toISOString().split('T')[0] : '',
               startTime: event.startTime || '',
               endTime: event.endTime || '',
               maxAttendees: event.maxAttendees || 100,
               requiresApproval: event.requiresApproval || false,
               price: event.price || 0,
               foodCount: event.foodCount || false,
               isRecurring: event.isRecurring || false
          });
          setShowForm(true);
     };

     const handleDelete = async (id) => {
          if (!window.confirm('Are you sure you want to delete this event?')) {
               return;
          }
          try {
               await api.delete(`/events/${id}`);
               toast.success('Event deleted successfully');
               fetchEvents();
          } catch (error) {
               toast.error('Failed to delete event');
          }
     };

     const resetForm = () => {
          setFormData({
               temple: '',
               title: '',
               titleHindi: '',
               description: '',
               descriptionHindi: '',
               eventType: 'puja',
               date: '',
               startTime: '',
               endTime: '',
               maxAttendees: 100,
               requiresApproval: false,
               price: 0,
               foodCount: false,
               isRecurring: false
          });
     };

     return (
          <div>
               <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Manage Events</h1>
                    <button
                         onClick={() => {
                              setShowForm(!showForm);
                              setEditingEvent(null);
                              resetForm();
                         }}
                         className="btn-primary flex items-center space-x-2"
                    >
                         <Plus size={20} />
                         <span>{showForm ? 'Cancel' : 'Create Event'}</span>
                    </button>
               </div>

               {showForm && (
                    <div className="card mb-6">
                         <h2 className="text-xl font-bold mb-4">
                              {editingEvent ? 'Edit Event' : 'Create New Event'}
                         </h2>
                         <form onSubmit={handleSubmit} className="space-y-4">
                              <div>
                                   <label className="block text-sm font-medium mb-2">
                                        Temple *
                                   </label>
                                   <select
                                        required
                                        value={formData.temple}
                                        onChange={(e) =>
                                             setFormData({ ...formData, temple: e.target.value })
                                        }
                                        className="w-full px-4 py-2 border rounded-lg"
                                   >
                                        <option value="">Select Temple</option>
                                        {temples.map((temple) => (
                                             <option key={temple._id} value={temple._id}>
                                                  {temple.name}
                                             </option>
                                        ))}
                                   </select>
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Title (English) *
                                        </label>
                                        <input
                                             type="text"
                                             required
                                             value={formData.title}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, title: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Title (Hindi) *
                                        </label>
                                        <input
                                             type="text"
                                             required
                                             value={formData.titleHindi}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       titleHindi: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="block text-sm font-medium mb-2">
                                        Event Type *
                                   </label>
                                   <select
                                        required
                                        value={formData.eventType}
                                        onChange={(e) =>
                                             setFormData({ ...formData, eventType: e.target.value })
                                        }
                                        className="w-full px-4 py-2 border rounded-lg"
                                   >
                                        <option value="puja">Puja</option>
                                        <option value="bhajan">Bhajan</option>
                                        <option value="chaturmas">Chaturmas</option>
                                        <option value="special">Special</option>
                                        <option value="other">Other</option>
                                   </select>
                              </div>

                              <div className="grid md:grid-cols-3 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Date *
                                        </label>
                                        <input
                                             type="date"
                                             required
                                             value={formData.date}
                                             onChange={(e) =>
                                                  setFormData({ ...formData, date: e.target.value })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Start Time *
                                        </label>
                                        <input
                                             type="time"
                                             required
                                             value={formData.startTime}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       startTime: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             End Time *
                                        </label>
                                        <input
                                             type="time"
                                             required
                                             value={formData.endTime}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       endTime: e.target.value
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Max Attendees *
                                        </label>
                                        <input
                                             type="number"
                                             required
                                             min="1"
                                             value={formData.maxAttendees}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       maxAttendees: parseInt(e.target.value)
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-sm font-medium mb-2">
                                             Price (₹)
                                        </label>
                                        <input
                                             type="number"
                                             min="0"
                                             value={formData.price}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       price: parseFloat(e.target.value)
                                                  })
                                             }
                                             className="w-full px-4 py-2 border rounded-lg"
                                        />
                                   </div>
                              </div>

                              <div className="flex items-center space-x-4">
                                   <label className="flex items-center space-x-2">
                                        <input
                                             type="checkbox"
                                             checked={formData.requiresApproval}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       requiresApproval: e.target.checked
                                                  })
                                             }
                                        />
                                        <span>Requires Approval</span>
                                   </label>
                                   <label className="flex items-center space-x-2">
                                        <input
                                             type="checkbox"
                                             checked={formData.foodCount}
                                             onChange={(e) =>
                                                  setFormData({
                                                       ...formData,
                                                       foodCount: e.target.checked
                                                  })
                                             }
                                        />
                                        <span>Food Count Required</span>
                                   </label>
                              </div>

                              <div className="flex space-x-4">
                                   <button type="submit" className="btn-primary">
                                        {editingEvent ? 'Update' : 'Create'}
                                   </button>
                                   <button
                                        type="button"
                                        onClick={() => {
                                             setShowForm(false);
                                             setEditingEvent(null);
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
                    {events.map((event) => (
                         <div key={event._id} className="card">
                              <div className="flex items-start justify-between mb-4">
                                   <div className="flex-1">
                                        <h3 className="font-bold text-lg">{event.title}</h3>
                                        <p className="text-sm text-gray-600">{event.titleHindi}</p>
                                        <p className="text-sm text-primary mt-1">
                                             {event.temple?.name}
                                        </p>
                                   </div>
                              </div>

                              <div className="space-y-2 mb-4">
                                   <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <Calendar size={16} />
                                        <span>
                                             {new Date(event.date).toLocaleDateString()}
                                        </span>
                                   </div>
                                   <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <Clock size={16} />
                                        <span>
                                             {event.startTime} - {event.endTime}
                                        </span>
                                   </div>
                                   <div className="text-sm">
                                        <span className="text-gray-600">Attendees: </span>
                                        <span className="font-medium">
                                             {event.currentAttendees} / {event.maxAttendees}
                                        </span>
                                   </div>
                                   <div className="text-sm">
                                        <span className="text-gray-600">Price: </span>
                                        <span className="font-medium">₹{event.price}</span>
                                   </div>
                              </div>

                              <div className="flex space-x-2">
                                   <button
                                        onClick={() => handleEdit(event)}
                                        className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                                   >
                                        <Edit size={16} />
                                        <span>Edit</span>
                                   </button>
                                   <button
                                        onClick={() => handleDelete(event._id)}
                                        className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center justify-center space-x-2"
                                   >
                                        <Trash2 size={16} />
                                        <span>Delete</span>
                                   </button>
                              </div>
                         </div>
                    ))}
               </div>
          </div>
     );
}
