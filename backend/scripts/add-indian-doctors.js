import mongoose from 'mongoose';
import dotenv from 'dotenv';
import doctorModel from '../models/doctorModel.js';
import bcrypt from 'bcrypt';

dotenv.config();

const doctors = [
  // General Physicians
  {
    name: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    password: "test123",
    speciality: "General physician",
    image: "https://img.freepik.com/free-photo/indian-doctor-with-stethoscope-white-coat_485689-6510.jpg",
    degree: "MBBS, MD (Internal Medicine)",
    experience: "15 years",
    about: "Senior consultant with expertise in managing chronic diseases and preventive healthcare.",
    available: true,
    fees: 500,
    address: { street: "Gandhi Nagar", city: "Mumbai", state: "Maharashtra", pincode: "400001" }
  },
  {
    name: "Dr. Priya Sharma",
    email: "priya.sharma@example.com",
    password: "test123",
    speciality: "General physician",
    image: "https://img.freepik.com/free-photo/woman-doctor-wearing-lab-coat-with-stethoscope-isolated_1303-29791.jpg",
    degree: "MBBS, DNB (Family Medicine)",
    experience: "12 years",
    about: "Specialized in family medicine and geriatric care.",
    available: true,
    fees: 600,
    address: { street: "Koramangala", city: "Bangalore", state: "Karnataka", pincode: "560034" }
  },

  // Pediatricians
  {
    name: "Dr. Amit Patel",
    email: "amit.patel@example.com",
    password: "test123",
    speciality: "Pediatricians",
    image: "https://img.freepik.com/free-photo/indian-male-doctor-examining-child_53876-96347.jpg",
    degree: "MBBS, MD (Pediatrics)",
    experience: "18 years",
    about: "Expert in child healthcare and development disorders.",
    available: true,
    fees: 800,
    address: { street: "Civil Lines", city: "Delhi", state: "Delhi", pincode: "110054" }
  },
  {
    name: "Dr. Sneha Reddy",
    email: "sneha.reddy@example.com",
    password: "test123",
    speciality: "Pediatricians",
    image: "https://img.freepik.com/free-photo/female-doctor-hospital-with-stethoscope_23-2148827776.jpg",
    degree: "MBBS, DCH, DNB (Pediatrics)",
    experience: "10 years",
    about: "Specialized in pediatric immunology and allergies.",
    available: true,
    fees: 700,
    address: { street: "Jubilee Hills", city: "Hyderabad", state: "Telangana", pincode: "500033" }
  },

  // Dermatologists
  {
    name: "Dr. Anjali Desai",
    email: "anjali.desai@example.com",
    password: "test123",
    speciality: "Dermatologist",
    image: "https://img.freepik.com/free-photo/doctor-with-white-coat-stethoscope_144627-43547.jpg",
    degree: "MBBS, MD (Dermatology)",
    experience: "14 years",
    about: "Expert in cosmetic dermatology and skin disorders.",
    available: true,
    fees: 1000,
    address: { street: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050" }
  },
  {
    name: "Dr. Vikram Singh",
    email: "vikram.singh@example.com",
    password: "test123",
    speciality: "Dermatologist",
    image: "https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg",
    degree: "MBBS, DVD, MD (Dermatology)",
    experience: "16 years",
    about: "Specialized in pediatric dermatology and laser treatments.",
    available: true,
    fees: 1200,
    address: { street: "Malviya Nagar", city: "Jaipur", state: "Rajasthan", pincode: "302017" }
  },

  // Gynecologists
  {
    name: "Dr. Meera Iyer",
    email: "meera.iyer@example.com",
    password: "test123",
    speciality: "Gynecologist",
    image: "https://img.freepik.com/free-photo/female-doctor-hospital_23-2148827775.jpg",
    degree: "MBBS, MS (Obstetrics & Gynecology)",
    experience: "20 years",
    about: "Experienced in high-risk pregnancies and gynecological surgeries.",
    available: true,
    fees: 1000,
    address: { street: "Indira Nagar", city: "Chennai", state: "Tamil Nadu", pincode: "600020" }
  },
  {
    name: "Dr. Deepika Gupta",
    email: "deepika.gupta@example.com",
    password: "test123",
    speciality: "Gynecologist",
    image: "https://img.freepik.com/free-photo/female-doctor-hospital-wearing-stethoscope_23-2148827779.jpg",
    degree: "MBBS, DGO, DNB (OB-GYN)",
    experience: "15 years",
    about: "Specialized in infertility treatment and laparoscopic surgery.",
    available: true,
    fees: 900,
    address: { street: "Salt Lake", city: "Kolkata", state: "West Bengal", pincode: "700091" }
  },

  // Neurologists
  {
    name: "Dr. Suresh Menon",
    email: "suresh.menon@example.com",
    password: "test123",
    speciality: "Neurologist",
    image: "https://img.freepik.com/free-photo/indian-doctor-sitting-desk-with-laptop-white-coat_485689-6511.jpg",
    degree: "MBBS, DM (Neurology)",
    experience: "22 years",
    about: "Expert in stroke treatment and neurodegenerative disorders.",
    available: true,
    fees: 1500,
    address: { street: "MG Road", city: "Bangalore", state: "Karnataka", pincode: "560001" }
  },
  {
    name: "Dr. Neha Kapoor",
    email: "neha.kapoor@example.com",
    password: "test123",
    speciality: "Neurologist",
    image: "https://img.freepik.com/free-photo/medium-shot-smiley-doctor-with-crossed-arms_23-2148868141.jpg",
    degree: "MBBS, MD, DM (Neurology)",
    experience: "17 years",
    about: "Specialized in pediatric neurology and epilepsy management.",
    available: true,
    fees: 1300,
    address: { street: "Vasant Kunj", city: "Delhi", state: "Delhi", pincode: "110070" }
  },

  // Gastroenterologists
  {
    name: "Dr. Arjun Nair",
    email: "arjun.nair@example.com",
    password: "test123",
    speciality: "Gastroenterologist",
    image: "https://img.freepik.com/free-photo/doctor-standing-with-folder-stethoscope_1291-16.jpg",
    degree: "MBBS, DM (Gastroenterology)",
    experience: "19 years",
    about: "Expert in advanced endoscopy and liver diseases.",
    available: true,
    fees: 1200,
    address: { street: "Paldi", city: "Ahmedabad", state: "Gujarat", pincode: "380007" }
  },
  {
    name: "Dr. Kavita Rao",
    email: "kavita.rao@example.com",
    password: "test123",
    speciality: "Gastroenterologist",
    image: "https://img.freepik.com/free-photo/indian-female-doctor_1157-34279.jpg",
    degree: "MBBS, MD, DM (Gastroenterology)",
    experience: "16 years",
    about: "Specialized in inflammatory bowel diseases and therapeutic endoscopy.",
    available: true,
    fees: 1100,
    address: { street: "Shivaji Nagar", city: "Pune", state: "Maharashtra", pincode: "411005" }
  }
];

const addDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing doctors
    await doctorModel.deleteMany({});
    console.log('Cleared existing doctors');

    // Hash passwords and create doctors
    for (const doctor of doctors) {
      const hash = await bcrypt.hash(doctor.password, 10);
      await doctorModel.create({
        ...doctor,
        password: hash,
        date: new Date()
      });
      console.log(`Created doctor: ${doctor.name}`);
    }

    console.log('All doctors created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

addDoctors();