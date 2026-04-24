import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link, useNavigate, useParams } from "react-router";

function UpdateSub() {
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const subjects = {
        SubId: '',
        SubName: '',
        Day: '',
        Date: '',
        Period: ''
    };
    const [subject, setSubject] = useState(subjects);
    const inputHandler = (e) => {
        const { name, value } = e.target;
        setSubject({ ...subject, [name]: value });
        console.log(name, value);
    }
    const { id } = useParams();
    useEffect(() => {
        axios.get(`http://localhost:8080/api/getSubById/${id}`)
            .then((res) => {
                console.log("Found Id is:", res);
                setSubject(res.data);
            })
            .catch((error) => {
                console.log("Failed to get by Id:", error);
            })
    }, [id]);

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put(`http://localhost:8080/api/updateSub/${id}`, subject);
            console.log("subject updated well:", res);
            setMsg("Subject edited, 3-secs to direct to list page...");
            setMsgType("well");
            setTimeout(() => { navigate('/GetSub'); }, 3000);
        } catch (error) {
            console.log("error updating subject:", error)
            setMsg(`Failed to edit subject with error:${error}`);
            setMsgType("not");
            setTimeout(() => { window.location.reload(); }, 5000);
        }
    }

    return (
        <div className="min-h-screen bg-blue-400 flex justify-center items-center">
            <div className="w-2xl bg-gray-50 p-4 shadow-lg rounded-lg">
                <h1 className="text-2xl p-2 font-bold">Update {subject.SubName} to New...</h1>
                <div className={`w-full p-2 font-medium text-center ${msgType == 'well' ? 'text-green-500' : 'text-red-500'}`}>{msg}</div>
                <form onSubmit={submitForm}>
                    <div>
                        <label className="block mt-2 font-medium">Subject Id</label>
                        <input type="text" name="SubId"
                            value={subject.SubId}
                            autoComplete="off"
                            placeholder="Enter Suject Id"
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Subject Name</label>
                        <input type="text" name="SubName"
                            autoComplete="off"
                            value={subject.SubName}
                            placeholder="Enter Suject Name"
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />

                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Day</label>
                        <select name="Day"
                            autoComplete="off"
                            value={subject.Day}
                            placeholder="Enter Day..."
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        >
                            <option value="">Select day</option>
                            <option value="1">1. Mon</option>
                            <option value="2">2. Tue</option>
                            <option value="3">3. Wed</option>
                            <option value="4">4. Thur</option>
                            <option value="5">5. Fri</option>
                        </select>
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Date</label>
                        <input type="date" name="Date"
                            autoComplete="off"
                            value={subject.Date}
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <div>
                        <label className="block mt-2 font-medium">Period</label>
                        <input type="number" name="Period"
                            autoComplete="off"
                            value={subject.Period}
                            placeholder="Enter Period..."
                            onChange={inputHandler}
                            required
                            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded font-medium"
                        />
                    </div>
                    <button type="submit" className="mt-2 p-2 font-medium text-white bg-blue-500 hover:bg-blue-700 rounded">update subject</button>&nbsp;&nbsp;
                    <Link to="/GetSub" className="mt-2 p-2 font-medium text-white bg-green-500 hover:bg-green-700 rounded">View List</Link>
                </form>
            </div>
        </div>
    )
}
export default UpdateSub;