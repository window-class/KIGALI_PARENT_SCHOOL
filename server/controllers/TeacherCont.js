import Teacher from "../models/Teacher.js";

export const insert = async (req, res) => {
    try {
        const newTeacher = new Teacher(req.body);
        const { TeacherId } = newTeacher;
        const teacherExist = await Teacher.findOne({ TeacherId });
        if (teacherExist) {
            return res.status(400).json({ msg: "Teacher already exist" });
        }
        const savedTeacher = await newTeacher.save();
        res.status(201).json(savedTeacher);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const gettAllTeachers = async (req, res) => {
    try {
        const list = await Teacher.find();
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getTeacherById = async (req, res) => {
    try {
        const { id } = req.params;
        const idFound = await Teacher.findById(id);
        if (!idFound) {
            return res.status(404).json({ msg: "No Id found" });
        }
        res.status(200).json(idFound);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const deleteTeacher = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Teacher.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ msg: "Nothing to delete" });
        }
        res.status(200).json({ msg: "Some data deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const updateTeacher = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Teacher.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ msg: "Nothing to update" })
        }
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}