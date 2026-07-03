import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import projectRoutes from "./routes/projects.js";
import certificateRoutes from "./routes/certificates.js";
import messageRoutes from "./routes/messages.js";
import uploadRoutes from "./routes/upload.js";

// Models for seeding
import User from "./models/User.js";
import Profile from "./models/Profile.js";
import Project from "./models/Project.js";
import Certificate from "./models/Certificate.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploads static folder
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use("/uploads", express.static(uploadDir));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/upload", uploadRoutes);

// Simple status endpoint
app.get("/api/status", (req, res) => {
  res.json({ status: "ok", message: "Server is running smoothly" });
});

// Seed Initial Data
const seedDB = async () => {
  try {
    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_EMAIL || "navaneeth3239@gmail.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "Navee3239";
    const userExists = await User.findOne({ email: adminEmail });
    if (!userExists) {
      await User.create({
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });
      console.log(`Admin user seeded: ${adminEmail} (password: ${adminPassword})`);
    }

    // 2. Seed Site Profile
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      await Profile.create({
        name: "Navaneeth B",
        first_name: "Navaneeth",
        title: "Full Stack Developer",
        roles: ["Full Stack Developer", "MERN Stack Engineer", "Problem Solver", "Tech Enthusiast"],
        tagline: "I build practical, scalable web applications that solve real-world problems with clean, modern engineering.",
        about: "I'm a Computer Engineering student passionate about Full Stack Development, Artificial Intelligence, Cybersecurity and Cloud Computing. I enjoy building practical applications that solve real-world problems using scalable technologies and modern software engineering practices.",
        location: "Udumalpet, Tamil Nadu, India",
        email: "navaneeth3239@gmail.com",
        phone: "+91 98650 13239",
        phone_raw: "919865013239",
        github: "https://github.com/Navaneeth3239",
        linkedin: "https://www.linkedin.com/in/navaneeth-b-74a4143ab",
        address: "Udumalpet, Tiruppur, Tamil Nadu",
        initials: "NB",
        photo_url: "/portfolio/navaneeth.jpg",
        resume_url: "/Navaneeth_B_Resume.pdf",
        stats: [
          { label: "Projects Built", value: 3, suffix: "+" },
          { label: "Technologies", value: 15, suffix: "+" },
          { label: "Certificates", value: 1, suffix: "" },
          { label: "Current CGPA", value: 9.2, suffix: "/10", decimals: 1 }
        ]
      });
      console.log("Default profile seeded");
    }

    // 3. Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      const defaultProjects = [
        {
          title: "Life Flow",
          subtitle: "Blood Bank Management System",
          description: "A responsive web-based blood bank platform connecting donors with patients. Includes donor registration, OTP authentication, blood search, urgent requests and an admin dashboard.",
          image_url: "/portfolio/project-lifeflow.jpg",
          tech: ["HTML", "Tailwind CSS", "JavaScript", "Node.js"],
          features: ["OTP Authentication", "Blood Search", "Urgent Requests", "Admin Dashboard", "Dark Mode"],
          demo: "https://life-flow-ten.vercel.app",
          accent: "from-rose-500 to-red-500",
          sort_order: 1,
        },
        {
          title: "Flourish-Fit",
          subtitle: "Fitness & Wellness Platform",
          description: "A MERN stack fitness platform to track workouts, monitor progress and achieve health goals with a modern, responsive and user-friendly experience.",
          image_url: "/portfolio/project-flourishfit.jpg",
          tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
          features: ["Workout Tracking", "Progress Charts", "Goal Setting", "Responsive UI"],
          github: "https://github.com/Navaneeth3239/flourish-fit",
          accent: "from-emerald-500 to-teal-500",
          sort_order: 2,
        },
        {
          title: "College Feedback System",
          subtitle: "Structured Feedback & Reports",
          description: "A feedback system that collects student feedback and generates structured reports as PDF. Built to handle a large number of users efficiently and reliably.",
          image_url: "/portfolio/project-feedback.jpg",
          tech: ["React", "Node.js", "Express.js", "Tailwind CSS", "Supabase"],
          features: ["Feedback Collection", "PDF Report Export", "Scalable Backend", "Clean UI"],
          github: "https://github.com/Navaneeth3239/NPTC_Feedback_Frontend",
          accent: "from-blue-500 to-cyan-500",
          sort_order: 3,
        }
      ];
      await Project.create(defaultProjects);
      console.log("Default projects seeded");
    }

    // 4. Seed Certificates
    const certificateCount = await Certificate.countDocuments();
    if (certificateCount === 0) {
      await Certificate.create({
        title: "Creativity & AI Certificate",
        org: "Nachimuthu Polytechnic College",
        date_text: "March 2025",
        category: "Achievement",
        image_url: "/portfolio/certificate-creativity.jpg",
        sort_order: 1,
      });
      console.log("Default certificates seeded");
    }
  } catch (error) {
    console.error("Seeding failed:", error);
  }
};

seedDB();

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});
