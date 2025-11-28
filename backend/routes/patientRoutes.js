import express from "express";
import {
  registerPatient,
  loginPatient,
  getPatientProfile,
  updatePatientProfile
} from "../controllers/patientController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerPatient);
router.post("/login", loginPatient);

// profile routes (protected)
router.get("/profile", protect(["patient"]), getPatientProfile);
router.put("/profile", protect(["patient"]), updatePatientProfile);

export default router;