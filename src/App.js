import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./screens/home/Home"
import Navbar from "./components/navbar/Navbar";
import Dashboard from "./screens/dashboard/Dashboard"
import ClassMembers from "./screens/classMembers/ClassMembers"
import Class from "./screens/class/Class";
import { useContext, useState } from "react";
import ClassQA from "./screens/classQA/ClassQA";
import ClassQuiz from "./screens/classQuiz/ClassQuiz";



function App() {
  const [currentClass, setCurrentClass] = useState(null);
  //const { user_api } = useContext(AuthContext);

  return (
    <div className="app">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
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
        </Routes>
      </Router>
    </div>
  );
}

export default App;
