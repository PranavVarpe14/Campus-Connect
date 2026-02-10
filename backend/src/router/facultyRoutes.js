import express from "express";
import {getFaculty, loginFaculty, registerFaculty} from '../controllers/faculty.controller.js'

const router = express.Router();

router.post("/register", registerFaculty);
router.post("/login", loginFaculty);
router.post("/get", getFaculty);

export default router;
