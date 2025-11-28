import mongoose from 'mongoose';
import dotenv from 'dotenv';
import doctorModel from '../models/doctorModel.js';
import bcrypt from 'bcrypt';

dotenv.config();

const doctors = [
  {
    name: "Dr. John Smith",
    email: "john.smith@example.com",
    password: "test123",
    speciality: "General physician",
    image: "https://example.com/placeholder.jpg",
    degree: "MBBS, MD",
    experience: "15 years",
    about: "Experienced general physician specializing in primary care and preventive medicine.",
    available: true,
    fees: 500,
    address: {
      street: "123 Medical Plaza",
      city: "New York",
      state: "NY",
      pincode: "10001"
    }
  },
  {
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@example.com",
    password: "test123",
    speciality: "Pediatricians",
    image: "https://example.com/placeholder.jpg",
    degree: "MBBS, MD Pediatrics",
    experience: "10 years",
    about: "Dedicated pediatrician with extensive experience in child healthcare.",
    available: true,
    fees: 600,
    address: {
      street: "456 Kids Care Center",
      city: "New York",
      state: "NY",
      pincode: "10001"
    }
  },
  {
    name: "Dr. Michael Chen",
    email: "michael.chen@example.com",
    password: "test123",
    speciality: "Dermatologist",
    image: "https://example.com/placeholder.jpg",
    degree: "MBBS, MD Dermatology",
    experience: "12 years",
    about: "Expert dermatologist specializing in both medical and cosmetic dermatology.",
    available: true,
    fees: 800,
    address: {
      street: "789 Skin Care Clinic",
      city: "New York",
      state: "NY",
      pincode: "10001"
    }
  }
];

const addDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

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

    console.log('All test doctors created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

addDoctors();