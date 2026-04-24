import Class from "../models/Class.js";

export const report = async (req, res) => {
    try {
        const results = await Class.find()
            .populate("SubId", "SubId SubName Day Date Period")
            .populate("TeacherId", "TeacherId TeacherName Email Gender");
        const final = results.map(item => ({
            SubId: item.SubId?.SubId,
            SubName: item.SubId?.SubName,
            Day: item.SubId?.Day,
            Date: item.SubId?.Date,
            Period: item.SubId?.Period,
            TeacherId: item.TeacherId?.TeacherId,
            TeacherName: item.TeacherId?.TeacherName,
            Email: item.TeacherId?.Email,
            Gender: item.TeacherId?.Gender,
            ClassId: item.ClassId,
            ClassName: item.ClassName,
            StuNumber: item.StuNumber
        }));
        res.status(202).json(final);
    } catch (error) {
        res.status(500).json({ errMsg: error.msg });
    }
}