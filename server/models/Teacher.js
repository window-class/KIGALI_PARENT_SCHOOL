import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
    TeacherId: { type: String, unique: true, required: true },
    TeacherName: { type: String, required: true },
    Email: { type: String, unique: true, required: true },
    Gender: { type: String, required: true },
    SubId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
})

const Teacher = mongoose.model("Teacher", teacherSchema);
export default Teacher;


