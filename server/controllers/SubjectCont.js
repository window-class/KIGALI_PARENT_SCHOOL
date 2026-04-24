import Subject from "../models/Subject.js";

export const insert = async (req, res) => {
    try {
        const newSub = new Subject(req.body);
        const { SubId } = newSub;
        const subExist = await Subject.findOne({ SubId });
        if (subExist) {
            return res.status(400).json({ msg: "Subject already exist" });
        }
        const savedSub = await newSub.save();
        res.status(201).json(savedSub);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const gettAllSub = async (req, res) => {
    try {
        const list = await Subject.find();
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getSubById = async (req, res) => {
    try {
        const { id } = req.params;
        const idFound = await Subject.findById(id);
        if (!idFound) {
            return res.status(404).json({ msg: "No Id found" });
        }
        res.status(200).json(idFound);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const deleteSub = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Subject.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ msg: "Nothing to delete" });
        }
        res.status(200).json({ msg: "Some data deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const updateSub = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Subject.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ msg: "Nothing to update" })
        }
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}