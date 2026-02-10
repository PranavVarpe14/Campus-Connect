import express from "express";
import { byDept, byFaculty, enroll, EnrollStudent, eventCreate ,getData,getEvent, ticket} from "../controllers/event.controller.js";

const router = express.Router();

router.post("/create", eventCreate)
router.post("/byFaculty", byFaculty)
router.post("/getData", getData)
router.get("/getEvent", getEvent)
router.post("/enroll", enroll)
router.post("/ticket", ticket)
router.post("/byDept", byDept)
router.post("/enrollStudent", EnrollStudent)

export default router;
