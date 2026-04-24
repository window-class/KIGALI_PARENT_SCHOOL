import express from 'express';
import { insert, gettAllSub, getSubById, deleteSub, updateSub } from '../controllers/SubjectCont.js';

const subroute = express.Router();

subroute.post("/addSub", insert);
subroute.get("/getSub", gettAllSub);
subroute.get("/getSubById/:id", getSubById);
subroute.delete("/deleteSub/:id", deleteSub);
subroute.put("/updateSub/:id", updateSub);

export default subroute;