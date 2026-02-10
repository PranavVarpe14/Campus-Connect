import cors from "cors";
import bodyParser from "body-parser";
import express from "express";
import cookieParser from "cookie-parser";


const app = express();
app.use(cors());
app.use(bodyParser.json({limit:"16kb"}));//accept json data
app.use(cookieParser()); //set cookie
app.use(express.static("public"));//store public assets files in public folder
app.use(express.urlencoded({extended:true,limit:"16kb"}))

import studentRoutes from "./router/studentRoutes.js";
import facultyRoutes from "./router/facultyRoutes.js";
import eventRoutes from "./router/eventRoutes.js";
import hodRoutes from './router/hodRoutes.js';

app.use("/student", studentRoutes);
app.use("/faculty", facultyRoutes);
app.use("/event", eventRoutes);
app.use("/hod", hodRoutes);

app.get('/api',async (req,res) => {
  res.send("hello world");
});

export {app}