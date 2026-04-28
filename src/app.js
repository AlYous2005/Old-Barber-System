const express = require('express');
const cors = require('cors');
const barberRoutes = require('./routes/barberRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const workingHoursRoutes = require('./routes/workingHoursRoutes');
const barberClosuresRoutes = require('./routes/barberClosuresRoutes');
const barberTimeBlocksRoutes = require('./routes/barberTimeBlocksRoutes');
const availableSlotsRoutes = require('./routes/availableSlotsRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const whatsappRoutes = require('./routes/whatsappRoutes');
const barberSettingsRoutes = require('./routes/barberSettingsRoutes');
const authRoutes = require('./routes/authRoutes');
const pushSubscriptionsRoutes = require('./routes/pushSubscriptionsRoutes');
const twilio = require('twilio');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// WhatsApp send message route
app.post('/api/whatsapp/send-message', (req, res) => {
  const { message, phoneNumber } = req.body;  // تأكد من تمرير البيانات بشكل صحيح

  const accountSid = 'YOUR_ACCOUNT_SID'; // ضع SID الخاص بك هنا
  const authToken = 'YOUR_AUTH_TOKEN';   // ضع Auth Token الخاص بك هنا

  const client = new twilio(accountSid, authToken);

  client.messages.create({
    body: message,
    from: 'whatsapp:+14155238886',  // رقم Twilio Sandbox الخاص بك
    to: 'whatsapp:+972539050491'    // رقم الهاتف الذي سيتم إرسال الرسالة إليه (بالصيغة الصحيحة)
  })
  .then(message => res.status(200).send({ success: true, messageSid: message.sid }))
  .catch(error => res.status(500).send({ success: false, error: error.message }));
});

// Routes
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'Barber Booking Backend is running' });
});

app.use('/api/barbers', barberRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/working-hours', workingHoursRoutes);
app.use('/api/barber-closures', barberClosuresRoutes);
app.use('/api/barber-time-blocks', barberTimeBlocksRoutes);
app.use('/api/available-slots', availableSlotsRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/whatsapp', whatsappRoutes);
app.use('/api/barber-settings', barberSettingsRoutes);
app.use('/api', pushSubscriptionsRoutes);

module.exports = app;