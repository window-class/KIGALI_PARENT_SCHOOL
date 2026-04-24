import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
    SubId: { type: String, unique: true, required: true },
    SubName: { type: String, required: true },
    Day: { type: String, required: true },
    Date: { type: String, required: true },
    Period: { type: String, required: true }
})
const Subject = mongoose.model("Subject", subjectSchema);
export default Subject;

