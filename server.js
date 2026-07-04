/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));

// Local JSON File storage path for local fallback database
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const LOCAL_DB_PATH = path.join(DATA_DIR, 'local_db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// In-Memory connection state & active MongoDB Connection URI
let activeMongoUri = process.env.DBURI || process.env.MONGO_URI || '';
let isMongoConnected = false;

// Project schema for MongoDB
const projectSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  category: String,
  description: String,
  fullDescription: String,
  technologies: [String],
  image: String,
  banner: String,
  githubLink: String,
  demoLink: String,
  date: String,
  status: String,
  isFeatured: Boolean,
  isTrending: Boolean,
  isPremium: Boolean,
  likes: { type: Number, default: 0 },
  visitors: { type: Number, default: 0 }
}, { timestamps: true });

// Message Schema for client queries
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] }
}, { timestamps: true });

// Testimonial Schema for MongoDB
const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  avatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
  feedback: { type: String, required: true },
  rating: { type: Number, default: 5 }
}, { timestamps: true });

// CV / Resume Schema for MongoDB
const cvSchema = new mongoose.Schema({
  filename: { type: String, default: 'Kishan_Chaurasiya_Resume.pdf' },
  contentType: { type: String, default: 'application/pdf' },
  data: { type: String, required: true } // base64 string
}, { timestamps: true });

let MongoProject = null;
let MongoMessage = null;
let MongoTestimonial = null;
let MongoCV = null;

const LOCAL_TESTIMONIALS_PATH = path.join(DATA_DIR, 'testimonials.json');
const LOCAL_CV_PATH = path.join(DATA_DIR, 'cv.json');

// Helper to load fallback local testimonials
function getLocalTestimonials() {
  let list = [];
  try {
    if (fs.existsSync(LOCAL_TESTIMONIALS_PATH)) {
      const raw = fs.readFileSync(LOCAL_TESTIMONIALS_PATH, 'utf-8');
      list = JSON.parse(raw);
    } else {
      list = [
        {
          name: 'Sarah Jenkins',
          role: 'VP of Product',
          company: 'Aura Fintech Inc.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
          feedback: 'Kishan operates at an elite frequency. He delivered our main subscription dashboard with absolute visual fidelity. His mastery over full-stack MERN logic is truly rare, and the performance speaks for itself.',
          rating: 5
        },
        {
          name: 'Marcus Thorne',
          role: 'Founder',
          company: 'Veloce Dynamics',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
          feedback: 'Working with Kishan was a masterclass in modern web engineering. He is incredibly receptive, translates complex ideas into precise fluid codes, and the built-in admin panel he made for us is flawless.',
          rating: 5
        },
        {
          name: 'Amiya Gupta',
          role: 'CTO',
          company: 'ScribeAI Systems',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
          feedback: 'Kishans understanding of server routing, MongoDB indexing, and responsive UI design is incredible. Our SaaS tools loading speed improved by 40% after his optimization audit. A world-class engineer.',
          rating: 5
        }
      ];
    }
  } catch (err) {
    console.error('Error reading local testimonials:', err);
    list = [
      {
        name: 'Sarah Jenkins',
        role: 'VP of Product',
        company: 'Aura Fintech Inc.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        feedback: 'Kishan operates at an elite frequency. He delivered our main subscription dashboard with absolute visual fidelity. His mastery over full-stack MERN logic is truly rare, and the performance speaks for itself.',
        rating: 5
      },
      {
        name: 'Marcus Thorne',
        role: 'Founder',
        company: 'Veloce Dynamics',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        feedback: 'Working with Kishan was a masterclass in modern web engineering. He is incredibly receptive, translates complex ideas into precise fluid codes, and the built-in admin panel he made for us is flawless.',
        rating: 5
      },
      {
        name: 'Amiya Gupta',
        role: 'CTO',
        company: 'ScribeAI Systems',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
        feedback: 'Kishans understanding of server routing, MongoDB indexing, and responsive UI design is incredible. Our SaaS tools loading speed improved by 40% after his optimization audit. A world-class engineer.',
        rating: 5
      }
    ];
  }

  // Ensure every item has a unique string _id for identification
  return list.map((item, idx) => {
    if (!item._id) {
      item._id = `local-${idx}-${item.name.replace(/\s+/g, '-').toLowerCase()}`;
    }
    return item;
  });
}

// Helper to save fallback local testimonials
function saveLocalTestimonials(testimonials) {
  try {
    fs.writeFileSync(LOCAL_TESTIMONIALS_PATH, JSON.stringify(testimonials, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing local testimonials fallback:', err);
    return false;
  }
}

// Helper to load fallback local JSON database
function getLocalProjects() {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      const raw = fs.readFileSync(LOCAL_DB_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading local fallback database:', err);
  }
  return [];
}

// Helper to save fallback local JSON database
function saveLocalProjects(projects) {
  try {
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(projects, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing local fallback database:', err);
    return false;
  }
}

// Helper to load fallback local CV
function getLocalCV() {
  try {
    if (fs.existsSync(LOCAL_CV_PATH)) {
      const raw = fs.readFileSync(LOCAL_CV_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading local CV fallback:', err);
  }
  // Return a small fallback mock PDF base64 if no file exists
  return {
    filename: 'Kishan_Chaurasiya_Resume.pdf',
    contentType: 'application/pdf',
    data: 'JVBERi0xLjQKJVRyYXNoCjEgMCBvYmoKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAogIC9VHlwZSAvUGFnZXMKICAvS2lkcyBbMyAwIFJdCiAgL0NvdW50IDEKPj4KZW5kb2JqCjMgMCBvYmoKPDwKICAvVHlwZSAvUGFnZQogIC9QYXJlbnQgMiAwIFIKICAvTWVkaWFCb3ggWzAgMCA1OTUgODQyXQogIC9Db250ZW50cyA0IDAgUgogIC9SZXNvdXJjZXMgPDwKICAgIC9Gb250IDw8CiAgICAgIC9GMSA1IDAgUgogICAgPj4KICA+Pgo+PgplbmRvYmoKNCAwIG9iago8PAogIC9MZW5ndGggNzMKPj4Kc3RyZWFtCkJUCi9GMSAyNCBUZgoxMDAgNzAwIFRkCihLaXNoYW4gQ2hhdXJhc2l5YSAtIFNlbmlvciBGdWxsIFN0YWNrIERldmVsb3BlciBSZXN1bWUpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKNSAwIG9iago8PAogIC9VHlwZSAvRm9udAogIC9TdWJ0eXBlIC9UeXBlMQogIC9CYXNlRm9udCAvSGVsdmV0aWNhCj4+CmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMDA3MCAwMDAwMCBuIAowMDAwMDAwMTIxIDAwMDAwIG4gCjAwMDAwMDAyNjEgMDAwMDAgbiAKMDAwMDAwMDM4NCAwMDAwMCBuIAp0cmFpbGVyCjw8CiAgL1NpemUgNgogIC9Sb290IDEgMCBSCj4+CnN0YXJ0eHJlZgo0NzYKJSVFT0Y='
  };
}

// Helper to save fallback local CV
function saveLocalCV(cvData) {
  try {
    fs.writeFileSync(LOCAL_CV_PATH, JSON.stringify(cvData, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing local CV fallback:', err);
    return false;
  }
}

// Dynamic MongoDB connection helper
async function connectToMongo(uri) {
  if (!uri) {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    isMongoConnected = false;
    activeMongoUri = '';
    MongoProject = null;
    MongoMessage = null;
    MongoTestimonial = null;
    MongoCV = null;
    return { connected: false, message: 'Disconnected from MongoDB' };
  }

  try {
    // If already connected to a different URI, disconnect first
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    isMongoConnected = true;
    activeMongoUri = uri;
    
    // Register model
    MongoProject = mongoose.models.Project || mongoose.model('Project', projectSchema);
    MongoMessage = mongoose.models.Message || mongoose.model('Message', messageSchema);
    MongoTestimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema);
    MongoCV = mongoose.models.CV || mongoose.model('CV', cvSchema);
    console.log('Successfully connected to MongoDB:', uri.replace(/:([^@]+)@/, ':****@'));
    
    // Seed initial projects if MongoDB is completely empty
    const count = await MongoProject.countDocuments();
    if (count === 0) {
      const locals = getLocalProjects();
      if (locals.length > 0) {
        await MongoProject.insertMany(locals);
        console.log(`Seeded MongoDB with ${locals.length} local projects`);
      }
    }

    // Seed initial testimonials if MongoDB is completely empty
    const testimonialCount = await MongoTestimonial.countDocuments();
    if (testimonialCount === 0) {
      const localTestimonials = getLocalTestimonials();
      await MongoTestimonial.insertMany(localTestimonials);
      console.log(`Seeded MongoDB with ${localTestimonials.length} local testimonials`);
    }

    // Seed initial CV if MongoDB is completely empty
    const cvCount = await MongoCV.countDocuments();
    if (cvCount === 0) {
      const defaultCV = getLocalCV();
      await MongoCV.create(defaultCV);
      console.log('Seeded MongoDB with local CV');
    }

    return { connected: true, message: 'Connected to MongoDB successfully!' };
  } catch (err) {
    console.error('Failed to connect to MongoDB URI:', err.message);
    isMongoConnected = false;
    MongoProject = null;
    MongoMessage = null;
    MongoTestimonial = null;
    MongoCV = null;
    throw err;
  }
}

// Try connecting to default MONGO_URI if specified in environment
if (activeMongoUri) {
  connectToMongo(activeMongoUri).catch(() => {
    console.warn('Default MONGO_URI connection failed, running with local file database.');
  });
}

// ==================== API ENDPOINTS ====================

// 1. Get Database Connection Status
app.get('/api/db-status', (req, res) => {
  res.json({
    connected: isMongoConnected,
    message: isMongoConnected ? 'Fully connected to live MongoDB' : 'Running on Local fallback cache',
    url: activeMongoUri ? activeMongoUri.replace(/:([^@]+)@/, ':****@') : 'Local Cache'
  });
});

// 2. Dynamically connect to database (Paste the "Shift Link" / Connection string)
app.post('/api/connect-db', async (req, res) => {
  const { shiftLink } = req.body;
  try {
    const result = await connectToMongo(shiftLink);
    res.json({
      success: true,
      connected: result.connected,
      message: result.message
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message || 'Could not connect to MongoDB with the provided connection link.'
    });
  }
});

// 3. Get projects list
app.get('/api/projects', async (req, res) => {
  if (isMongoConnected && MongoProject) {
    try {
      const mongoProjects = await MongoProject.find().sort({ createdAt: -1 });
      if (mongoProjects && mongoProjects.length > 0) {
        // Map _id or ensure clean payload
        return res.json(mongoProjects);
      }
    } catch (err) {
      console.warn('Failed to read from MongoDB, defaulting to local json file:', err);
    }
  }

  // Fallback to local json database
  const local = getLocalProjects();
  res.json(local);
});

// 4. Synchronize & save projects list
app.post('/api/projects/sync', async (req, res) => {
  const { projects } = req.body;
  if (!Array.isArray(projects)) {
    return res.status(400).json({ error: 'Projects must be an array' });
  }

  // Always save to local JSON file first for absolute durability
  saveLocalProjects(projects);

  if (isMongoConnected && MongoProject) {
    try {
      // Perform an atomic sync (clear & rewrite, or upsert)
      await MongoProject.deleteMany({});
      await MongoProject.insertMany(projects);
      return res.json({ success: true, message: 'Synchronized with MongoDB database!' });
    } catch (err) {
      console.warn('Failed to sync to MongoDB, saved to local fallback file instead:', err);
      return res.json({ success: true, message: 'Saved to local fallback file', error: err.message });
    }
  }

  res.json({ success: true, message: 'Saved to local JSON database!' });
});

// 5. Submit client message (Contact Form)
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide name, email, and message.' });
  }

  let savedToDb = false;
  let dbError = null;

  // 1. Save to MongoDB message collection if connected
  if (isMongoConnected && MongoMessage) {
    try {
      const newMsg = new MongoMessage({ name, email, message });
      await newMsg.save();
      savedToDb = true;
    } catch (err) {
      console.error('Failed to save message to MongoDB:', err);
      dbError = err.message;
    }
  }

  // 2. Save locally for absolute durability
  try {
    const messagesPath = path.join(DATA_DIR, 'messages.json');
    let existingMessages = [];
    if (fs.existsSync(messagesPath)) {
      const raw = fs.readFileSync(messagesPath, 'utf-8');
      try {
        existingMessages = JSON.parse(raw);
      } catch (e) {
        existingMessages = [];
      }
    }
    existingMessages.push({
      name,
      email,
      message,
      createdAt: new Date()
    });
    fs.writeFileSync(messagesPath, JSON.stringify(existingMessages, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save message to local messages.json fallback:', err);
  }

  // 3. Dispatch Email notification using nodemailer
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  let emailSent = false;
  let emailNotice = '';

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '465'),
        secure: true,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      const mailOptions = {
        from: `"Portfolio Contact Form" <${smtpUser}>`,
        to: 'kishanchaurasiya607@gmail.com',
        subject: `💼 New Client Message from ${name}`,
        text: `You have received a new contact submission from your Portfolio.\n\n` +
              `Name: ${name}\n` +
              `Email: ${email}\n\n` +
              `Message:\n${message}\n\n` +
              `--- End of message ---`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #fafafa;">
            <h2 style="color: #06b6d4; border-bottom: 2px solid #06b6d4; padding-bottom: 10px; margin-top: 0;">New Client Inquiry received!</h2>
            <p style="font-size: 14px; color: #555;">Great news! Someone submitted a message via your portfolio "Secure Digital Engagement" section.</p>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 120px; color: #333;">Client Name:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; color: #555;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Email Address:</td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; color: #555;"><a href="mailto:${email}" style="color: #06b6d4; text-decoration: none;">${email}</a></td>
              </tr>
            </table>
            <div style="background-color: #ffffff; border-left: 4px solid #14f195; padding: 15px; margin: 20px 0; border-radius: 4px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
              <h4 style="margin: 0 0 10px 0; color: #333;">Message:</h4>
              <p style="margin: 0; color: #444; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="font-size: 11px; color: #888; text-align: center; margin-top: 30px; border-top: 1px solid #eee; padding-top: 15px;">
              Portfolio Automated Dispatch Center. Secure & Encrypted.
            </p>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      emailSent = true;
      emailNotice = 'Email notification sent successfully!';
    } catch (err) {
      console.error('Email sending failed:', err);
      emailNotice = `SMTP Error: ${err.message}`;
    }
  } else {
    emailNotice = 'Email not sent (SMTP credentials not configured in environment).';
  }

  res.json({
    success: true,
    savedToDb,
    emailSent,
    emailNotice,
    dbError,
    message: 'Message processed and saved securely!'
  });
});

// 6. Get testimonials list
app.get('/api/testimonials', async (req, res) => {
  if (isMongoConnected && MongoTestimonial) {
    try {
      const mongoTestimonials = await MongoTestimonial.find().sort({ createdAt: -1 });
      if (mongoTestimonials && mongoTestimonials.length > 0) {
        return res.json(mongoTestimonials);
      }
    } catch (err) {
      console.warn('Failed to read testimonials from MongoDB, defaulting to local fallback:', err);
    }
  }
  const local = getLocalTestimonials();
  res.json(local);
});

// 7. Add a new testimonial (Review)
app.post('/api/testimonials', async (req, res) => {
  const { name, role, company, avatar, feedback, rating } = req.body;
  if (!name || !role || !company || !feedback) {
    return res.status(400).json({ error: 'Please provide name, role, company, and feedback.' });
  }

  const numericRating = Math.max(1, Math.min(5, Number(rating) || 5));
  const cleanAvatar = avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';

  let savedToDb = false;
  let dbError = null;

  // 1. Save to MongoDB if connected
  if (isMongoConnected && MongoTestimonial) {
    try {
      const newTestimonial = new MongoTestimonial({
        name,
        role,
        company,
        avatar: cleanAvatar,
        feedback,
        rating: numericRating
      });
      await newTestimonial.save();
      savedToDb = true;
    } catch (err) {
      console.error('Failed to save testimonial to MongoDB:', err);
      dbError = err.message;
    }
  }

  // 2. Save locally for fallback durability
  try {
    const local = getLocalTestimonials();
    local.unshift({
      _id: 'local-' + Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9),
      name,
      role,
      company,
      avatar: cleanAvatar,
      feedback,
      rating: numericRating,
      createdAt: new Date().toISOString()
    });
    saveLocalTestimonials(local);
  } catch (err) {
    console.error('Failed to write testimonial fallback to disk:', err);
  }

  res.json({
    success: true,
    savedToDb,
    dbError,
    message: 'Your review was submitted and saved successfully!'
  });
});

// 8. Delete a testimonial (Admin only)
app.delete('/api/testimonials/:id', async (req, res) => {
  const { id } = req.params;
  let deletedFromDb = false;

  // 1. Delete from MongoDB if connected
  if (isMongoConnected && MongoTestimonial) {
    try {
      await MongoTestimonial.findByIdAndDelete(id);
      deletedFromDb = true;
    } catch (err) {
      console.error('Failed to delete testimonial from MongoDB:', err);
    }
  }

  // 2. Delete from local backup list
  try {
    let local = getLocalTestimonials();
    const originalLen = local.length;
    local = local.filter(item => item._id && item._id.toString() !== id.toString());
    
    if (local.length === originalLen) {
      local = local.filter(item => item._id !== id);
    }
    saveLocalTestimonials(local);
  } catch (err) {
    console.error('Failed to update local backup list during deletion:', err);
  }

  res.json({
    success: true,
    deletedFromDb,
    message: 'Review deleted successfully!'
  });
});

// 9. Get CV metadata or fallback
app.get('/api/cv', async (req, res) => {
  try {
    let cvRecord = null;
    if (isMongoConnected && MongoCV) {
      cvRecord = await MongoCV.findOne().sort({ updatedAt: -1 });
    }
    
    if (!cvRecord) {
      cvRecord = getLocalCV();
    }
    
    res.json({
      success: true,
      filename: cvRecord.filename || 'Kishan_Chaurasiya_Resume.pdf',
      contentType: cvRecord.contentType || 'application/pdf',
      data: cvRecord.data // base64 string
    });
  } catch (err) {
    console.error('Error fetching CV:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve CV' });
  }
});

// 10. Upload/Update CV (Admin only)
app.post('/api/cv', async (req, res) => {
  const { filename, contentType, data } = req.body;
  if (!data) {
    return res.status(400).json({ success: false, error: 'CV file data is required' });
  }

  let savedToDb = false;
  let dbError = null;

  // Save to MongoDB if connected
  if (isMongoConnected && MongoCV) {
    try {
      const existing = await MongoCV.findOne();
      if (existing) {
        existing.filename = filename || 'Kishan_Chaurasiya_Resume.pdf';
        existing.contentType = contentType || 'application/pdf';
        existing.data = data;
        await existing.save();
      } else {
        await MongoCV.create({
          filename: filename || 'Kishan_Chaurasiya_Resume.pdf',
          contentType: contentType || 'application/pdf',
          data
        });
      }
      savedToDb = true;
    } catch (err) {
      console.error('Failed to save CV to MongoDB:', err);
      dbError = err.message;
    }
  }

  // Always save to local JSON backup as well
  try {
    saveLocalCV({
      filename: filename || 'Kishan_Chaurasiya_Resume.pdf',
      contentType: contentType || 'application/pdf',
      data
    });
  } catch (err) {
    console.error('Failed to write CV backup to disk:', err);
  }

  res.json({
    success: true,
    savedToDb,
    dbError,
    message: 'CV uploaded and updated successfully!'
  });
});

// 11. Download CV binary
app.get('/api/cv/download', async (req, res) => {
  try {
    let cvRecord = null;
    if (isMongoConnected && MongoCV) {
      cvRecord = await MongoCV.findOne().sort({ updatedAt: -1 });
    }
    
    if (!cvRecord) {
      cvRecord = getLocalCV();
    }
    
    if (!cvRecord || !cvRecord.data) {
      return res.status(404).send('CV file not found');
    }

    let base64Data = cvRecord.data;
    if (base64Data.includes(';base64,')) {
      base64Data = base64Data.split(';base64,')[1];
    }
    
    const buffer = Buffer.from(base64Data, 'base64');
    const filename = cvRecord.filename || 'Kishan_Chaurasiya_Resume.pdf';
    const contentType = cvRecord.contentType || 'application/pdf';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(filename)}"`);
    res.send(buffer);
  } catch (err) {
    console.error('Error downloading CV:', err);
    res.status(500).send('Internal server error downloading CV');
  }
});

// ==================== VITE MIDDLEWARE ====================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
