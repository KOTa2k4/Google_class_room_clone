import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Login from "./screens/login/Login"
import Register from "./screens/register/Register"
import Navbar from "./components/navbar/Navbar";
import Dashboard from "./screens/dashboard/Dashboard"
import ClassMembers from "./screens/classMembers/ClassMembers"
import Class from "./screens/class/Class";
import { useContext, useState } from "react";
import ClassQA from "./screens/classQA/ClassQA";
import ClassQuiz from "./screens/classQuiz/ClassQuiz";
import { AuthContext } from "./context/authContext/AuthContext";


function App() {
  const [currentClass, setCurrentClass] = useState(null);
  const { user } = useContext(AuthContext)

  return (
    <div className="app">
      <Router>
        <Routes>
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          {user &&
            (<>
              <Route path="/dashboard"
                element={
                  <>
                    <Navbar />
                    <Dashboard />
                  </>
                }
              />
              <Route path="/class/:id"
                element={
                  <>
                    <Navbar currentClass={currentClass} />
                    <Class setCurrentClass={setCurrentClass} />
                  </>
                }
              />
              <Route path="/class/:id/members"
                element={
                  <>
                    <Navbar currentClass={currentClass} />
                    <ClassMembers />
                  </>
                }
              />
              <Route path="/class/:id/Q&A"
                element={
                  <>
                    <Navbar currentClass={currentClass} />
                    <ClassQA />
                  </>
                }
              />
              <Route path="/class/:id/quiz"
                element={
                  <>
                    <Navbar currentClass={currentClass} />
                    <ClassQuiz />
                  </>
                }
              />
            </>
            )
          }
        </Routes>
      </Router>
    </div>
  );
}

export default App;
