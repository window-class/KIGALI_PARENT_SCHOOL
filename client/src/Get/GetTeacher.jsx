import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

function GetTeacher() {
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

    const deleteOne = async (id) => {
        axios.delete(`http://localhost:8080/api/deleteTeacher/${id}`)
            .then((res) => {
                setTeachers((prevTea) => prevTea.filter((tea) => tea._id !== id));
                console.log("Something deleted is:", res);
            })
            .catch((error) => {
                console.log("Nothing deleted with error:", error);
            })
    }
    return (
        <div className="min-h-screen flex justify-center items-center bg-blue-400">
            <div className="w-6xl bg-gray-50 shadow-lg rounded-lg">
                <h1 className="text-2xl font-bold p-2">Available Teachers...</h1>
                <table className="w-full">
                    <thead className="text-xl font-bold text-white bg-blue-500">
                        <tr>
                            <th className="p-2">No</th>
                            <th className="p-2">Teacher Id</th>
                            <th className="p-2">Suject Id</th>
                            <th className="p-2">Teacher Names</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Gender</th>
                            <th className="p-2" colSpan={2}>action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teachers.map((teacher, index) => (
                            <tr key={teacher._id} className="border-b-1 border-gray-500 hover:bg-gray-200 hover:border-blue-400">
                                <td className="p-2 text-center font-medium">{index + 1}</td>
                                <td className="p-2">{teacher.TeacherId}</td>
                                <td className="p-2">{teacher.SubId}</td>
                                <td className="p-2">{teacher.TeacherName}</td>
                                <td className="p-2">{teacher.Email}</td>
                                <td className="p-2 text-center">{teacher.Gender}</td>
                                <td className="p-2">
                                    <button className="p-1 text-white font-medium bg-red-500 hover:bg-red-700 cursor-pointer rounded"
                                        onClick={() => { if (window.confirm(`ready to delete ${teacher.TeacherName} ?`)) deleteOne(teacher._id) }}>delete</button>
                                </td>
                                <td className="p-2">
                                    <Link
                                        to={`/UpdateTeacher/` + teacher._id}
                                        className="p-1 text-white font-medium bg-green-500 hover:bg-green-700 cursor-pointer rounded"
                                    >update</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="w-full p-2">
                    <Link className="float-left text-blue-600 hover:underline p-2" to="/AddTeacher">&larr;Register New</Link>
                    <Link className="float-right text-blue-600 hover:underline p-2" to="/">Home&uarr;</Link>
                </div>
            </div>
        </div>
    )
}

export default GetTeacher;