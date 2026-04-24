import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';

function FinalReport() {
    const [report, setReport] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8080/api/report")
            .then((res) => {
                setReport(res.data);
            })
            .catch((error) => {
                console.error("Error searching for report data:", error);
            });
    }, []);

    const filteredReport = report.filter((item) => {
        if (!fromDate && !toDate) return true;
       
        const itemDate = new Date(item.Date);
        const from = fromDate ? new Date(fromDate) : null;
        const to = toDate ? new Date(toDate) : null;

        if (from && itemDate < from) return false;
        if (to && itemDate > to) return false;
       
        return true;
    });

    const printHandle = () => {
        const printContent = document.getElementById('print');
        const WinPrint = window.open('', '', 'width=900, height=650');
        WinPrint.document.write(`
            <html>
                <head>
                    <title>Print Report</title>
                    <style>
                        table { width: 100%; border-collapse: collapse; }
                        th, td { border: 1px solid black; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                    </style>
                </head>
                <body>${printContent.innerHTML}</body>
            </html>
        `);
        WinPrint.document.close();
        WinPrint.focus();
        WinPrint.print();
        WinPrint.close();
    }

    return (
        <div className="min-h-screen bg-blue-50 pb-10">
            <nav className="w-full p-4 text-center space-x-8 bg-slate-800 shadow-md">
                <Link to="/" className="text-blue-100 font-medium hover:text-white transition">Home</Link>
                <Link to="/GetClass" className="text-blue-100 font-medium hover:text-white transition">Classes</Link>
                <Link to="/GetTeacher" className="text-blue-100 font-medium hover:text-white transition">Teachers</Link>
                <Link to="/GetSub" className="text-blue-100 font-medium hover:text-white transition">Subjects</Link>
            </nav>

            <div className="max-w-7xl mx-auto px-4">
                <div className="mt-6 p-4 bg-white rounded-xl shadow-sm border border-blue-100 flex flex-wrap items-center justify-center gap-6">
                    <div className="flex items-center gap-2">
                        <label className="font-semibold text-gray-700">From:</label>
                        <input
                            type="date"
                            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="font-semibold text-gray-700">To:</label>
                        <input
                            type="date"
                            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
                    </div>
                    {(fromDate || toDate) && (
                        <button
                            onClick={() => {setFromDate(""); setToDate("");}}
                            className="text-sm text-red-500 font-medium cursor-pointer hover:underline"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>

                <div id="print" className="mt-6 bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-200">
                    <table className="w-full text-sm lg:text-base">
                        <thead>
                            <tr className="bg-indigo-900 text-white">
                                <th className="p-4 text-2xl" colSpan={11}>The Final Report Of KIGALI PARENT SCHOOL</th>
                            </tr>
                            <tr className="bg-blue-600 text-white">
                                <th className="p-3 border-r border-blue-500">No</th>
                                <th className="p-3 border-r border-blue-500">Sub Id</th>
                                <th className="p-3 border-r border-blue-500">Sub Name</th>
                                <th className="p-3 border-r border-blue-500">Day</th>
                                <th className="p-3 border-r border-blue-500">Date</th>
                                <th className="p-3 border-r border-blue-500">Period</th>
                                <th className="p-3 border-r border-blue-500">Teacher</th>
                                <th className="p-3 border-r border-blue-500">Email</th>
                                <th className="p-3 border-r border-blue-500">Sex</th>
                                <th className="p-3 border-r border-blue-500">Class</th>
                                <th className="p-3">Students</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredReport.length > 0 ? (
                                filteredReport.map((item, index) => (
                                    <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                                        <td className="p-3 text-center font-bold text-gray-500">{index + 1}</td>
                                        <td className="p-3">{item.SubId}</td>
                                        <td className="p-3 font-medium">{item.SubName}</td>
                                        <td className="p-3">{item.Day}</td>
                                        <td className="p-3">{item.Date}</td>
                                        <td className="p-3">{item.Period}</td>
                                        <td className="p-3">{item.TeacherName}</td>
                                        <td className="p-3 text-blue-600 italic">{item.Email}</td>
                                        <td className="p-3">{item.Gender}</td>
                                        <td className="p-3">{item.ClassName}</td>
                                        <td className="p-3 text-center font-bold text-indigo-700">{item.StuNumber}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={11} className="p-10 text-center text-gray-400 italic">
                                        No data found for the selected date range.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 flex justify-center">
                    <button
                        className="flex items-center gap-2 text-white px-8 py-3 font-bold bg-indigo-700 hover:bg-indigo-800 transition-all rounded-full shadow-lg"
                        onClick={printHandle}
                    >
                        <span>🖨️</span> Print Full Report
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FinalReport;