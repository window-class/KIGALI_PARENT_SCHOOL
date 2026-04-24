import Class from "../models/Class.js";

export const insert = async (req, res) => {
    try {
        const newClass = new Class(req.body);
        const { ClassId } = newClass;
        const ClassExist = await Class.findOne({ ClassId });
        if (ClassExist) {
            return res.status(400).json({ msg: "Class already exist" });
        }
        const savedClass = await newClass.save();
        res.status(201).json(savedClass);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const gettAllClass = async (req, res) => {
    try {
        const list = await Class.find();
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getClassById = async (req, res) => {
    try {
        const { id } = req.params;
        const idFound = await Class.findById(id);
        if (!idFound) {
            return res.status(404).json({ msg: "No Id found" });
        }
        res.status(200).json(idFound);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const deleteClass = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Class.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ msg: "Nothing to delete" });
        }
        res.status(200).json({ msg: "Some data deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const updateClass = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Class.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ msg: "Nothing to update" })
        }
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}