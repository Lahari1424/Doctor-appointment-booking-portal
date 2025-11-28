import express from "express";
import { registerDoctor, loginDoctor } from "../controllers/authController.js";
import { registerPatient, loginPatient } from "../controllers/patientController.js";

const router = express.Router();

// Doctor auth routes
router.post("/doctors/register", registerDoctor);
router.post("/doctors/login", loginDoctor);

// Patient auth routes
router.post("/patients/register", registerPatient);
router.post("/patients/login", loginPatient);

export default router;