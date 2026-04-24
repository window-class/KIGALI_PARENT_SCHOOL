import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from './assets/Icon.png';
import { useAuth } from "./App";

function Home() {

const { logoutUser } = useAuth();
const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

    return (
        <div className="min-h-screen flex flex-col bg-gray-100">
         
            <header className="fixed top-0 left-0 w-full z-50 bg-blue-600/90 backdrop-blur-md shadow-md text-white p-4">
                <nav className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex gap-6 font-semibold">
                        <Link to="/AddSub" className="hover:text-blue-200 transition-colors">Subjects</Link>
                        <Link to="/AddTeacher" className="hover:text-blue-200 transition-colors">Teachers</Link>
                        <Link to="/AddClass" className="hover:text-blue-200 transition-colors">Classes</Link>
                        <Link to="/report" className="hover:text-blue-200 transition-colors">Report</Link>
                    </div>
                    <Link className="bg-red-500 px-4 py-1 ml-4 rounded hover:bg-red-700 transition">
                    <button onClick={handleLogout} className="cursor-pointer" title="Logout">Logout</button>
                    </Link>
                </nav>
            </header>
            <main className="flex-grow pt-24 pb-12 px-6 max-w-7xl mx-auto w-full">
                <h1 className="font-extrabold text-center text-gray-800 text-4xl mb-12 tracking-tight">
                    KIGALI PARENT SCHOOL PORTAL
                </h1>
                <div
                    className="rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center p-8"
                    style={{ backgroundImage: `url(${Icon})`, backgroundSize:'100%' }}
                >   
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        <Link to="/GetSub" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-blue-500/80 hover:bg-blue-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2">
                                <span>Subjects Management</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">View & Edit</span>
                            </div>
                        </Link>

                        <Link to="/GetTeacher" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-pink-500/80 hover:bg-pink-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2">
                                <span>Teacher's Management</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">Staff Records</span>
                            </div>
                        </Link>

                        <Link to="/GetClass" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-purple-500/80 hover:bg-purple-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2">
                                <span>Classes Management</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">Classrooms</span>
                            </div>
                        </Link>

                        <Link to="/report" className="group">
                            <div className="flex flex-col justify-center items-center h-48 bg-orange-500/80 hover:bg-orange-600 text-white font-bold text-xl rounded-2xl shadow-lg transform transition hover:-translate-y-2">
                                <span>Reports</span>
                                <span className="text-sm font-normal mt-2 opacity-80 group-hover:opacity-100">Academic Data</span>
                            </div>
                        </Link>

                        <div className="flex flex-col justify-center items-center h-48 bg-slate-500/80 text-white font-bold text-xl rounded-2xl shadow-lg cursor-default">
                            <span>Quick Links</span>
                        </div>

                        <div className="flex flex-col justify-center items-center h-48 bg-green-500/80 text-white font-bold text-xl rounded-2xl shadow-lg cursor-default">
                            <span>More Info</span>
                        </div>

                    </div>
                </div>
            </main>
            <footer className="w-full bg-gray-900 text-gray-400 py-6 border-t border-gray-800">
                <div className="text-center">
                    <p className="text-sm">&copy; 2026 Kigali Parent School. All rights reserved.</p>
                    <p className="text-xs mt-1 italic font-light text-gray-500">Designed by Mr. Jonathan</p>
                </div>
            </footer>
        </div>
    );
}

export default Home;