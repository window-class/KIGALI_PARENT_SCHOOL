import express from 'express';
import { insert, gettAllClass, getClassById, deleteClass, updateClass } from '../controllers/ClassCont.js';

const classroute = express.Router();

classroute.post("/addClass", insert);
classroute.get("/getClass", gettAllClass);
classroute.get("/getClassById/:id", getClassById);
classroute.delete("/deleteClass/:id", deleteClass);
classroute.put("/updateClass/:id", updateClass);

export default classroute;