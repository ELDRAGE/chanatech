import express from "express";
import bodyParser from "body-parser";
import mysql from "mysql2";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());

// ✅ Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME,
  Port: 3306,
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    return;
  }
  console.log("✅ Database connected!");
});

// ✅ Contact form route
app.post("/api/contact", (req, res) => {
  const { fullname, email, phone, subject, message } = req.body;

  if (!fullname || !email || !phone || !subject || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // 1️⃣ Save to database (make sure table exists in MySQL)
  const sql =
    "INSERT INTO contact_messages (fullname, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [fullname, email, phone, subject, message], (err, result) => {
    if (err) {
      console.error("❌ DB Error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    // 2️⃣ Send email
    const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,   // e.g. mail.yourdomain.com
  port: process.env.SMTP_PORT,   // 465 for SSL, 587 for TLS
  secure: process.env.SMTP_PORT == 465, // true for port 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,  // your company email
    pass: process.env.EMAIL_PASS,  // email password
  },
});

    const mailOptions = {
      from: email,
      to: process.env.RECEIVER_EMAIL,
      subject: `📩 New Contact Message: ${subject}`,
      text: `
You received a new message from your website contact form:

Full Name: ${fullname}
Email: ${email}
Phone: ${phone}
Subject: ${subject}
Message: ${message}
      `,
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.error("❌ Email Error:", err);
        return res.status(500).json({ error: "Email sending failed" });
      }
      res.status(200).json({ success: "Message sent successfully!" });
    });
  });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
