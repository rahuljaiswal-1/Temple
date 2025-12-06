
import express from 'express';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
     try {
          const query = req.user.role === 'user' ? { user: req.user._id } : {};
          const bookings = await Booking.find(query)
               .populate('event')
               .populate('temple')
               .populate('user', 'name email phone')
               .sort({ createdAt: -1 });
          res.json(bookings);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.get('/:id', protect, async (req, res) => {
     try {
          const booking = await Booking.findById(req.params.id)
               .populate('event')
               .populate('temple')
               .populate('user', 'name email phone');

          if (!booking) {
               return res.status(404).json({ message: 'Booking not found' });
          }

          if (req.user.role === 'user' && booking.user._id.toString() !== req.user._id.toString()) {
               return res.status(403).json({ message: 'Access denied' });
          }

          res.json(booking);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/', protect, async (req, res) => {
     try {
          const { event: eventId, attendees = 1, foodCount = 0 } = req.body;

          const normalizedAttendees = Number(attendees);
          if (Number.isNaN(normalizedAttendees) || normalizedAttendees <= 0) {
               return res.status(400).json({ message: 'Invalid attendee count' });
          }

          const event = await Event.findById(eventId);
          if (!event) {
               return res.status(404).json({ message: 'Event not found' });
          }

          if (event.currentAttendees + normalizedAttendees > event.maxAttendees) {
               return res.status(400).json({ message: 'Event is full' });
          }

          const booking = await Booking.create({
               user: req.user._id,
               event: eventId,
               temple: event.temple,
               bookingType: 'event',
               attendees: normalizedAttendees,
               foodCount: Number(foodCount) || 0,
               amount: event.price * normalizedAttendees,
               approvalStatus: event.requiresApproval ? 'pending' : 'approved'
          });

          event.currentAttendees += normalizedAttendees;
          await event.save();

          res.status(201).json(booking);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.put('/:id/approve', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const { approvalStatus, approvalNotes } = req.body;
          const booking = await Booking.findByIdAndUpdate(
               req.params.id,
               {
                    approvalStatus,
                    approvalNotes,
                    approvedBy: req.user._id,
                    status: approvalStatus === 'approved' ? 'confirmed' : 'cancelled'
               },
               { new: true }
          );
          res.json(booking);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.delete('/:id', protect, async (req, res) => {
     try {
          const booking = await Booking.findById(req.params.id);

          if (!booking) {
               return res.status(404).json({ message: 'Booking not found' });
          }

          // Super admin can delete, others can only cancel
          if (req.user.role === 'super_admin') {
               // Delete the booking permanently
               const event = await Event.findById(booking.event);
               if (event) {
                    event.currentAttendees -= booking.attendees;
                    await event.save();
               }
               await Booking.findByIdAndDelete(req.params.id);
               return res.json({ message: 'Booking deleted successfully' });
          }

          // Regular users and admins can only cancel
          if (req.user.role === 'user' && booking.user.toString() !== req.user._id.toString()) {
               return res.status(403).json({ message: 'Access denied' });
          }

          booking.status = 'cancelled';
          await booking.save();

          const event = await Event.findById(booking.event);
          if (event) {
               event.currentAttendees -= booking.attendees;
               await event.save();
          }

          res.json({ message: 'Booking cancelled' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;
