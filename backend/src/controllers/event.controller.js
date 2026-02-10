import Event from '../models/event_model.js'
import Hod from '../models/hod_model.js'
import Faculty from '../models/faculty_model.js'
import Student from '../models/student_model.js'
const eventCreate = async (req, res) => {
    console.log(req.body);
    try {
        const { eventName, description, coordinators, time, date, location } = req.body.eventData;
        const { department, hodId } = req.body;
        if (!Array.isArray(coordinators) || coordinators.length === 0) {
            return res.status(400).json({ message: "At least one coordinator is required" });
        }
        // Save event in MongoDB
        const newEvent = await Event.create({ department, eventName, description, coordinators, time, date, location, progress: 0 });
        await Hod.findByIdAndUpdate(hodId, { $push: { event: newEvent._id } }, { new: true });
        coordinators.map(async (item) => {
            await Faculty.findByIdAndUpdate(item.coordinator, { $push: { event: newEvent._id } })
        })
        res.status(201).json({ message: "Event created successfully", event: newEvent });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}

const getEvent = async (req, res) => {
    try {
        // Save event in MongoDB
        const newEvent = await Event.find();
        res.status(201).json({ message: "Event created successfully", event: newEvent });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}
const ticket= async (req, res) => {
    const {_id} = req.body;
    try {
        // Save event in MongoDB
        const newEvent = await Event.findById(_id);
        res.status(201).json({ message: "Event created successfully", event: newEvent });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}

const byFaculty = async (req, res) => {
    const { coordinatorId } = req.body;
    console.log(req.body);
    try {
        // Save event in MongoDB
        const newEvent = await Event.find({
            coordinators: { $elemMatch: { coordinator: coordinatorId } }
        });
        console.log(newEvent);

        res.status(201).json({ message: "Event created successfully", event: newEvent });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}
const byDept = async (req, res) => {
    const { department } = req.body;
    try {
        // Save event in MongoDB
        const newEvent = await Event.find({department:department});
        console.log(newEvent);

        res.status(201).json({ message: "Event created successfully", event: newEvent });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}
const getData = async (req, res) => {
    const { _id } = req.body;
    console.log(_id);

    try {
        // Save event in MongoDB
        const newEvent = await Event.findById(_id);
        console.log(newEvent);

        res.status(201).json({ message: "Event created successfully", event: newEvent });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}
const EnrollStudent = async (req, res) => {
    const { _id } = req.body;
    console.log(_id);

    try {
        // Save event in MongoDB
        const student = await Student.find({event:_id});
        console.log(student);

        res.status(201).json({ message: "Event created successfully", student: student });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}

const enroll = async (req, res) => {
    const { eventId, studentId } = req.body;
    try {
        await Event.findByIdAndUpdate(eventId, { $push: { totalEnroll: studentId } }, { new: true });
        await Student.findByIdAndUpdate(studentId, { $push: { event: eventId } }, { new: true })
        const user = await Student.findById(studentId);
        res.status(201).json({ message: "enroll successfully", user });

    } catch (error) {
        res.status(500).json({ message: "Error creating event", error: error.message });
    }
}
export { eventCreate, getEvent, byFaculty, getData, enroll,ticket ,byDept,EnrollStudent};