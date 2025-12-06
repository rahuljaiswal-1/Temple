import nodemailer from 'nodemailer';
import twilio from 'twilio';

const transporter = nodemailer.createTransport({
     host: process.env.EMAIL_HOST,
     port: process.env.EMAIL_PORT,
     auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
     }
});

const twilioClient = twilio(
     process.env.TWILIO_ACCOUNT_SID,
     process.env.TWILIO_AUTH_TOKEN
);

export const sendEmail = async ({ to, subject, html }) => {
     try {
          await transporter.sendMail({
               from: process.env.EMAIL_USER,
               to,
               subject,
               html
          });
     } catch (error) {
          console.error('Email error:', error);
     }
};

export const sendSMS = async ({ to, message }) => {
     try {
          await twilioClient.messages.create({
               body: message,
               from: process.env.TWILIO_PHONE_NUMBER,
               to
          });
     } catch (error) {
          console.error('SMS error:', error);
     }
};
