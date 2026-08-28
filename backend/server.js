import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();

// Configure CORS
const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*',
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(express.json());

// Helper to get today's date in IST (YYYY-MM-DD)
const getTodayIST = () => {
  const options = { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' };
  const formatter = new Intl.DateTimeFormat('en-IN', options);
  const parts = formatter.formatToParts(new Date());
  const year = parts.find(p => p.type === 'year').value;
  const month = parts.find(p => p.type === 'month').value;
  const day = parts.find(p => p.type === 'day').value;
  return `${year}-${month}-${day}`;
};

// API Status Check
app.get('/api/status', (req, res) => {
  res.status(200).json({ success: true, status: 'API is running' });
});

// POST route for booking a shoot
app.post('/api/book-shoot', async (req, res) => {
  const {
    fullName,
    phone,
    email,
    service,
    date,
    time,
    location,
    peopleCount,
    budget,
    message
  } = req.body;

  // Validation
  if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
    return res.status(400).json({ success: false, message: 'Full name is required' });
  }
  if (!phone || typeof phone !== 'string' || !phone.trim()) {
    return res.status(400).json({ success: false, message: 'Phone number is required' });
  }
  if (!/^[+]?[0-9\s\-()]{7,20}$/.test(phone)) {
    return res.status(400).json({ success: false, message: 'Invalid phone number format' });
  }
  if (!email || typeof email !== 'string' || !email.trim()) {
    return res.status(400).json({ success: false, message: 'Email address is required' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address format' });
  }
  if (!service || typeof service !== 'string' || !service.trim()) {
    return res.status(400).json({ success: false, message: 'Service selection is required' });
  }
  if (!date || typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ success: false, message: 'A valid preferred date (YYYY-MM-DD) is required' });
  }
  
  const todayIST = getTodayIST();
  if (date < todayIST) {
    return res.status(400).json({ success: false, message: 'Preferred date cannot be in the past' });
  }

  if (!time || typeof time !== 'string' || !time.trim()) {
    return res.status(400).json({ success: false, message: 'Preferred time is required' });
  }
  if (!location || typeof location !== 'string' || !location.trim()) {
    return res.status(400).json({ success: false, message: 'Shoot location is required' });
  }

  const parsedPeopleCount = parseInt(peopleCount, 10);
  if (isNaN(parsedPeopleCount) || parsedPeopleCount < 1) {
    return res.status(400).json({ success: false, message: 'Number of people must be at least 1' });
  }

  const bookingId = `shoot-${Date.now()}`;
  const submittedAt = new Date().toISOString();

  // SMTP Transporter
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT, 10) || 587,
    secure: process.env.EMAIL_PORT === '465', // true for port 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const subject = `NEW SHOOT BOOKING — ${fullName.toUpperCase()} — ${service.toUpperCase()}`;
  const formattedBudget = budget ? `₹${budget}` : 'Not specified';

  const emailHtml = `
    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a; background-color: #050505; color: #f4f4f5; padding: 30px;">
      <div style="text-align: center; border-bottom: 1px solid #D4AF37; padding-bottom: 20px; margin-bottom: 25px;">
        <span style="font-size: 10px; letter-spacing: 0.3em; color: #D4AF37; font-weight: bold; text-transform: uppercase; display: block; margin-bottom: 5px;">RP Studio</span>
        <h2 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 0.1em; text-transform: uppercase;">New Shoot Booking</h2>
      </div>
      
      <p style="font-size: 14px; line-height: 1.6; color: #a1a1aa; margin-bottom: 20px;">
        Hello Ritesh,
      </p>
      <p style="font-size: 14px; line-height: 1.6; color: #a1a1aa; margin-bottom: 25px;">
        You have received a new shoot booking request from your website. Below are the details provided by the customer:
      </p>
      
      <div style="margin-bottom: 30px;">
        <h3 style="font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: #D4AF37; border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 15px;">Customer Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="width: 35%; padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Full Name:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Phone Number:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;"><a href="tel:${phone}" style="color: #D4AF37; text-decoration: none;">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Email Address:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;"><a href="mailto:${email}" style="color: #D4AF37; text-decoration: none;">${email}</a></td>
          </tr>
        </table>
      </div>
      
      <div style="margin-bottom: 30px;">
        <h3 style="font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: #D4AF37; border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 15px;">Shoot Specifications</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="width: 35%; padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Service:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff; font-weight: 500;">${service}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Preferred Date:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;">${date}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Preferred Time:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;">${time}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Location:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;">${location}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Number of People:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #ffffff;">${peopleCount}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 13px; color: #71717a; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Estimated Budget:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #4ade80; font-weight: bold;">${formattedBudget}</td>
          </tr>
        </table>
      </div>
      
      <div style="margin-bottom: 30px;">
        <h3 style="font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: #D4AF37; border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 15px;">Requirements / Message</h3>
        <div style="font-size: 13.5px; line-height: 1.6; color: #e4e4e7; background-color: #0c0c0e; border: 1px solid #27272a; padding: 15px; min-height: 80px; white-space: pre-wrap;">${message || 'No additional message provided.'}</div>
      </div>
      
      <div style="border-t: 1px solid #27272a; padding-top: 20px; font-size: 11px; color: #52525b; line-height: 1.5;">
        <div><strong>Booking ID:</strong> ${bookingId}</div>
        <div><strong>Submitted At:</strong> ${submittedAt}</div>
        <p style="margin-top: 15px; font-style: italic; color: #71717a;">
          To reply directly to the customer, you can reply directly to this email or send an email to <a href="mailto:${email}" style="color: #D4AF37; text-decoration: none;">${email}</a>.
        </p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"RP Studio Booking" <${process.env.EMAIL_USER}>`,
    to: process.env.OWNER_EMAIL || 'riteshpowar.videography26@gmail.com',
    replyTo: email, // Set client email as reply-to for easy follow-up
    subject: subject,
    html: emailHtml
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({
      success: true,
      message: 'Booking request sent successfully',
      bookingId
    });
  } catch (error) {
    console.error('Email send error:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to send booking request. Please check your connection or try again later.'
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
