import express from 'express';
import { insert, gettAllTeachers, getTeacherById, deleteTeacher, updateTeacher } from '../controllers/TeacherCont.js';

const teacherRoute = express.Router();

teacherRoute.post("/addTeacher", insert);
teacherRoute.get("/getTeacher", gettAllTeachers);
teacherRoute.get("/getTeacherById/:id", getTeacherById);
teacherRoute.delete("/deleteTeacher/:id", deleteTeacher);
teacherRoute.put("/updateTeacher/:id", updateTeacher);

export default teacherRoute;