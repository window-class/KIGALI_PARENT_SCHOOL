import React, { useState, useEffect } from "react";
import axios from 'axios';
import { Link, useNavigate } from "react-router";

function AddTeacher() {
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const teachers = {
        TeacherId: '',
        TeacherName: '',
        Email: '',
        Gender: '',
        SubId: ''
    };
    const [teacher, setTeacher] = useState(teachers);
    const inputHandler = (e) => {
        const { name, value } = e.target;
        setTeacher({ ...teacher, [name]: value });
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

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:8080/api/addTeacher", teacher);
            console.log("teacher added well:", res);
            setMsg("Teacher added, 3-secs to direct to list page...");
            setMsgType("well");
            setTimeout(() => { navigate('/GetTeacher'); }, 3000);
        } catch (error) {
            console.log("error adding teacher:", error)
            setMsg(`Failed to add teacher with error:${error}`);
            setMsgType("not");
            setTimeout(() => { window.location.reload(); }, 5000);
        }
    }

    return (
        <div className="min-h-screen bg-blue-400 flex justify-center items-center">
            <div className="w-2xl bg-gray-50 p-4 shadow-lg rounded-lg">
                <h1 className="text-2xl p-2 font-bold">Add New Teacher...</h1>
                <div className={`w-full p-2 font-medium text-center ${msgType == 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
                <form onSubmit={submitForm}>
                    <div>
                        <label className="block mt-2 font-medium">Teacher Id</label>
                        <input type="text" name="TeacherId"
                            autoComplete="off"
                            placeholder="Enter Teacher Id..."
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Teacher Name</label>
                        <input type="text" name="TeacherName"
                            autoComplete="off"
                            placeholder="Enter Teacher Name..."
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />

                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Email</label>
                        <input type="email" name="Email"
                            autoComplete="off"
                            placeholder="Enter email..."
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Gender</label>
                        <select name="Gender"
                            autoComplete="off"
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        >
                            <option value="">Select your gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Subject Id</label>
                        <select name="SubId"
                            autoComplete="off"
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        >
                            <option value="">Select Subject Id:...</option>
                            {subjects.map((sub, index) => (
                                <option value={sub._id} key={sub._id}>{index + 1}. {sub.SubId}</option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="mt-2 p-2 font-medium text-white bg-blue-500 hover:bg-blue-700 rounded">Register Teacher</button>&nbsp;&nbsp;
                    <Link to="/GetTeacher" className="mt-2 p-2 font-medium text-white bg-green-500 hover:bg-green-700 rounded">View List</Link>
                </form>
            </div>
        </div>
    )
}
export default AddTeacher;