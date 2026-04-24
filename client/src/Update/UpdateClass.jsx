import React, { useState, useEffect } from "react";
import axios from 'axios';
import { Link, useNavigate, useParams } from "react-router";

function UpdateClass() {
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const classes = {
        ClassId: '',
        ClassName: '',
        StuNumber: '',
        TeacherId: '',
        SubId: ''
    };
    const [clas, setClas] = useState(classes);
    const inputHandler = (e) => {
        const { name, value } = e.target;
        setClas({ ...clas, [name]: value });
        console.log(name, value);
    }

    const [subjects, setSubjects] = useState([]);
    useEffect(() => {
        const fetchSub = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/getSub", subjects);
                console.log("Data Found:", res);
                setSubjects(res.data);
            } catch (error) {
                console.log("Failed to fetch data", error);
            }
        }
        fetchSub();
    }, []);

    const [teachers, setTeachers] = useState([]);
    useEffect(() => {
        const fetchTeacher = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/getTeacher", teachers);
                console.log("Data Found:", res);
                setTeachers(res.data);
            } catch (error) {
                console.log("Failed to fetch data", error);
            }
        }
        fetchTeacher();
    }, []);
    const { id } = useParams();
    useEffect(() => {
        axios.get(`http://localhost:8080/api/getClassById/${id}`)
            .then((res) => {
                setClas(res.data);
                console.log("Found Id is:", res);
            })
            .catch((error) => {
                console.log("Failed to get By Id:", error);
            })
    }, [id]);
    const submitForm = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put(`http://localhost:8080/api/updateClass/${id}`, clas);
            console.log("Class edited well:", res);
            setMsg("Class updated, 3-secs to direct to list page...");
            setMsgType("well");
            setTimeout(() => { navigate('/GetClass'); }, 3000);
        } catch (error) {
            console.log("error modifying class:", error)
            setMsg(`Failed to alt class with error:${error}`);
            setMsgType("not");
            setTimeout(() => { window.location.reload(); }, 5000);
        }
    }

    return (
        <div className="min-h-screen bg-blue-400 flex justify-center items-center">
            <div className="w-2xl bg-gray-50 p-4 shadow-lg rounded-lg">
                <h1 className="text-2xl p-2 font-bold">Modify <u>{clas.ClassName}</u> Class</h1>
                <div className={`w-full p-2 font-medium text-center ${msgType == 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
                <form onSubmit={submitForm}>
                    <div>
                        <label className="block mt-2 font-medium">Class Id</label>
                        <input type="text" name="ClassId"
                            autoComplete="off"
                            value={clas.ClassId}
                            placeholder="Enter Class Id"
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Class Name</label>
                        <input type="text" name="ClassName"
                            autoComplete="off"
                            value={clas.ClassName}
                            placeholder="Enter Class Name"
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />

                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Student Number</label>
                        <input type="number" name="StuNumber"
                            autoComplete="off"
                            value={clas.StuNumber}
                            placeholder="Enter Student Number..."
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Teacher Id</label>
                        <select name="TeacherId"
                            autoComplete="off"
                            value={clas.TeacherId}
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        >
                            <option value="">Select Teacher Id...</option>
                            {teachers.map((teacher, index) => (
                                <option value={teacher._id} key={teacher._id}>{index + 1}. {teacher.TeacherId}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Subject Id</label>
                        <select name="SubId"
                            autoComplete="off"
                            value={clas.SubId}
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        >
                            <option value="">Select Subject Id...</option>
                            {subjects.map((sub, index) => (
                                <option value={sub._id} key={sub._id}>{index + 1}. {sub.SubId}</option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="mt-2 p-2 font-medium text-white bg-blue-500 hover:bg-blue-700 rounded">Alter Class</button>&nbsp;&nbsp;
                    <Link to="/GetClass" className="mt-2 p-2 font-medium text-white bg-green-500 hover:bg-green-700 rounded">View List</Link>
                </form>
            </div>
        </div>
    )
}

export default UpdateClass;