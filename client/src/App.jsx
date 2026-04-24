import React, { createContext, useContext, useState, useEffect } from "react"; 
import axios from "axios"; 
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom"; 

import Register from './components/Register'; 
import Login from './components/Login';

import Home from "./Home";

import AddSub from "./Add/AddSub";
import GetSub from "./Get/GetSub";
import UpdateSub from "./Update/UpdateSub";

import AddTeacher from "./Add/AddTeacher";
import GetTeacher from "./Get/GetTeacher";
import UpdateTeacher from "./Update/UpdateTeacher";

import AddClass from "./Add/AddClass";
import GetClass from "./Get/GetClass";
import UpdateClass from "./Update/UpdateClass";

import FinalReport from "./FinalReport";


const AuthContext = createContext({}); 
export const useAuth = () => useContext(AuthContext); 
//  Protect with Outlet for hihg scalable pages... 
const Protected = () => { 
  const { isAuthenticated, loading } = useAuth(); 
  if (loading) return <div>Loading...</div>; 
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />; 
};


function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false); 
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true); 
 
  const setAuthToken = (token) => { 
    if (token) { 
      axios.defaults.headers.common["x-auth-token"] = token; 
      localStorage.setItem("token", token); 
    } else { 
      delete axios.defaults.headers.common["x-auth-token"]; 
      localStorage.removeItem("token"); 
    } 
  }; 
 
  useEffect(() => { 
    const checkAuth = async () => { 
      const token = localStorage.getItem("token"); 
      if (token) { 
        setAuthToken(token); 
        try { 
          const res = await axios.get("http://localhost:8080/api/auth/user"); 
          setUser(res.data); 
          setIsAuthenticated(true); 
        } catch { 
          setAuthToken(null); 
        } 
      } 
setLoading(false); 
}; 
checkAuth(); 
}, []); 
// use loginUser function 
const loginUser = async (token) => { 
setAuthToken(token); 
try { 
const res = await axios.get("http://localhost:8080/api/auth/user"); 
setUser(res.data); 
setIsAuthenticated(true); 
return true; 
} catch { 
setAuthToken(null); 
return false; 
} 
}; 
const logoutUser = () => { 
setAuthToken(null); 
setIsAuthenticated(false); 
setUser(null); 
}; 
const authContextValue = { 
isAuthenticated, 
    user, 
    loading, 
    loginUser,   // again use loginUser and logoutUser functions 
    logoutUser, 
  };
  
  
    return (
       <AuthContext.Provider value={authContextValue}> 
       <BrowserRouter>
       <Routes>
          <Route path="/register" element={<Register />} /> 
          <Route path="/login" element={<Login />} /> 

        <Route element={<Protected />}>
                <Route path="/" element={<Home />} />
                <Route path="/AddSub" element={<AddSub />} />
                <Route path="/GetSub" element={<GetSub />} />
                <Route path="/UpdateSub/:id" element={<UpdateSub />} />

                <Route path="/AddTeacher" element={<AddTeacher />} />
                <Route path="/GetTeacher" element={<GetTeacher />} />
                <Route path="/UpdateTeacher/:id" element={<UpdateTeacher />} />

                <Route path="/AddClass" element={<AddClass />} />
                <Route path="/GetClass" element={<GetClass />} />
                <Route path="/UpdateClass/:id" element={<UpdateClass />} />

                <Route path="/report" element={<FinalReport />} />
                </Route>
            </Routes>
        </BrowserRouter>
        </AuthContext.Provider>
    )
}

export default App;