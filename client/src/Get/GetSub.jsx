import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

function GetSub() {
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

    const deleteOne = async (id) => {
        axios.delete(`http://localhost:8080/api/deleteSub/${id}`)
            .then((res) => {
                setSubjects((prevSub) => prevSub.filter((sub) => sub._id !== id));
                console.log("Something deleted is:", res);
            })
            .catch((error) => {
                console.log("Nothing deleted with error:", error);
            })
    }
    return (
        <div className="min-h-screen flex justify-center items-center bg-blue-400">
            <div className="w-6xl bg-gray-50 shadow-lg rounded-lg">
                <h1 className="text-2xl font-bold p-2">Sujects List...</h1>
                <table className="w-full">
                    <thead className="text-xl font-bold text-white bg-blue-500">
                        <tr>
                            <th className="p-2">No</th>
                            <th className="p-2">Subject Id</th>
                            <th className="p-2">Suject Name</th>
                            <th className="p-2">Days</th>
                            <th className="p-2">Date</th>
                            <th className="p-2">Periods/day</th>
                            <th className="p-2">Tot Mon Periods</th>
                            <th className="p-2" colSpan={2}>action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {subjects.map((subject, index) => (
                            <tr key={subject._id} className="border-b-1 border-gray-500 hover:bg-gray-200 hover:border-blue-400">
                                <td className="p-2 text-center font-medium">{index + 1}</td>
                                <td className="p-2">{subject.SubId}</td>
                                <td className="p-2">{subject.SubName}</td>
                                <td className="p-2 text-center">{subject.Day}</td>
                                <td className="p-2">{subject.Date}</td>
                                <td className="p-2 text-center">{subject.Period}</td>
                                <td className="p-2 text-center">{subject.Day * 4} days/month</td>
                                <td className="p-2">
                                    <button className="p-1 text-white font-medium bg-red-500 hover:bg-red-700 cursor-pointer rounded"
                                        onClick={() => { if (window.confirm(`ready to delete ${subject.SubName} subject?`)) deleteOne(subject._id) }}>delete</button>
                                </td>
                                <td className="p-2">
                                    <Link
                                        to={`/UpdateSub/` + subject._id}
                                        className="p-1 text-white font-medium bg-green-500 hover:bg-green-700 cursor-pointer rounded"
                                    >update</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="w-full p-2">
                    <Link className="float-left text-blue-600 hover:underline p-2" to="/AddSub">&larr;Add New</Link>
                    <Link className="float-right text-blue-600 hover:underline p-2" to="/">Home&uarr;</Link>
                </div>
            </div>
        </div>
    )
}

export default GetSub;