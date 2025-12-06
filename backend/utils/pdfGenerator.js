import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generateDonationReceipt = async (donation, payment, temple) => {
     return new Promise((resolve, reject) => {
          const doc = new PDFDocument({ margin: 50 });
          const filename = `donation_receipt_${donation._id}.pdf`;
          const filepath = path.join(process.cwd(), 'uploads', 'receipts', filename);
          
          // Ensure directory exists
          const dir = path.dirname(filepath);
          if (!fs.existsSync(dir)) {
               fs.mkdirSync(dir, { recursive: true });
          }
          
          const stream = fs.createWriteStream(filepath);
          doc.pipe(stream);

          // Header
          doc.fontSize(24).fillColor('#D4AF37').text('🕉️ दान रसीद', { align: 'center' });
          doc.fontSize(20).fillColor('#000000').text('Donation Receipt', { align: 'center' });
          doc.moveDown(0.5);
          doc.strokeColor('#D4AF37').lineWidth(2).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
          doc.moveDown();

          // Receipt Details
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Receipt No: ${donation._id}`, { align: 'left' });
          doc.text(`Date: ${new Date(donation.createdAt).toLocaleDateString('en-IN', { 
               year: 'numeric', 
               month: 'long', 
               day: 'numeric' 
          })}`, { align: 'left' });
          doc.moveDown();

          // Donor Information
          doc.fontSize(14).fillColor('#D4AF37').text('Donor Information / दाता की जानकारी', { underline: true });
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Name / नाम: ${donation.donorName}`);
          doc.text(`Email: ${donation.email}`);
          doc.text(`Phone / फोन: ${donation.phone}`);
          if (donation.purpose) {
               doc.text(`Purpose / उद्देश्य: ${donation.purpose}`);
          }
          doc.moveDown();

          // Temple Information
          doc.fontSize(14).fillColor('#D4AF37').text('Temple Information / मंदिर की जानकारी', { underline: true });
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Temple / मंदिर: ${temple.nameHindi || temple.name}`);
          if (temple.address) {
               doc.text(`Address / पता: ${temple.address}`);
          }
          doc.moveDown();

          // Payment Details
          doc.fontSize(14).fillColor('#D4AF37').text('Payment Details / भुगतान विवरण', { underline: true });
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Amount / राशि: ₹${donation.amount}`);
          if (payment?.razorpayPaymentId) {
               doc.text(`Payment ID: ${payment.razorpayPaymentId}`);
          }
          doc.text(`Status / स्थिति: ${donation.paymentStatus === 'paid' ? 'Paid / भुगतान' : 'Pending / लंबित'}`);
          doc.moveDown();

          // Footer
          doc.fontSize(10).fillColor('#666666').text('This is a computer-generated receipt. / यह एक कंप्यूटर-जनित रसीद है।', { align: 'center' });
          doc.text('Thank you for your donation. May Lord Shiva bless you. / आपके दान के लिए धन्यवाद। भगवान शिव आपको आशीर्वाद दें।', { align: 'center' });

          doc.end();

          stream.on('finish', () => resolve(filepath));
          stream.on('error', reject);
     });
};

export const generateBookingReceipt = async (booking, payment) => {
     return new Promise((resolve, reject) => {
          const doc = new PDFDocument({ margin: 50 });
          const filename = `booking_receipt_${booking._id}.pdf`;
          const filepath = path.join(process.cwd(), 'uploads', 'receipts', filename);
          
          const dir = path.dirname(filepath);
          if (!fs.existsSync(dir)) {
               fs.mkdirSync(dir, { recursive: true });
          }
          
          const stream = fs.createWriteStream(filepath);
          doc.pipe(stream);

          // Header
          doc.fontSize(24).fillColor('#D4AF37').text('📋 बुकिंग रसीद', { align: 'center' });
          doc.fontSize(20).fillColor('#000000').text('Booking Receipt', { align: 'center' });
          doc.moveDown(0.5);
          doc.strokeColor('#D4AF37').lineWidth(2).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
          doc.moveDown();

          // Receipt Details
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Receipt No: ${booking._id}`);
          doc.text(`Date: ${new Date(booking.createdAt).toLocaleDateString('en-IN')}`);
          doc.moveDown();

          // User Information
          doc.fontSize(14).fillColor('#D4AF37').text('User Information', { underline: true });
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Name: ${booking.user?.name || 'N/A'}`);
          doc.text(`Email: ${booking.user?.email || 'N/A'}`);
          doc.text(`Phone: ${booking.user?.phone || 'N/A'}`);
          doc.moveDown();

          // Booking Details
          doc.fontSize(14).fillColor('#D4AF37').text('Booking Details', { underline: true });
          doc.fontSize(12).fillColor('#000000');
          doc.text(`Temple: ${booking.temple?.name || 'N/A'}`);
          if (booking.event) {
               doc.text(`Event: ${booking.event?.title || 'N/A'}`);
          }
          doc.text(`Attendees: ${booking.attendees}`);
          doc.text(`Amount: ₹${booking.amount}`);
          doc.text(`Status: ${booking.status}`);
          doc.moveDown();

          // Payment Details
          if (payment) {
               doc.fontSize(14).fillColor('#D4AF37').text('Payment Details', { underline: true });
               doc.fontSize(12).fillColor('#000000');
               doc.text(`Payment ID: ${payment.razorpayPaymentId || 'N/A'}`);
               doc.text(`Status: ${payment.status}`);
          }

          doc.end();

          stream.on('finish', () => resolve(filepath));
          stream.on('error', reject);
     });
};
