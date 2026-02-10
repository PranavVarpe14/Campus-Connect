import express from "express";
import { addHod, getDeparment, loginHod } from "../controllers/hod.controller.js";

const router = express.Router();

router.post("/addhod", addHod)
router.post("/login", loginHod)
router.get("/getDepartment", getDeparment)

export default router;
