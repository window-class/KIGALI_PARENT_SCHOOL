import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
    ClassId: { type: String, unique: true, required: true },
    ClassName: { type: String, required: true },
    StuNumber: { type: String, required: true },
    TeacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true },
    SubId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true }
})

const Class = mongoose.model("Class", classSchema);
export default Class;


