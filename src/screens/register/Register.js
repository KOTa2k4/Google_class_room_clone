import axios from "axios";
import { register } from "../../context/authContext/apiCalls";
import "./Register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Home() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [full_name, setFull_name] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register({ email, password, full_name });
            navigate("/login");
        } catch (err) {
            alert(err.response?.data?.data?.detail || "Đăng ký thất bại");
        }
    };



    return (
        <div className="home">
            <div className="home__container">
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/5/59/Google_Classroom_Logo.png"
                    alt="Google Classroom"
                    className="home__image"
                />

                <form className="home__form" onSubmit={handleSubmit} >
                    <input
                        type="text"
                        placeholder="Full name"
                        value={full_name}
                        onChange={(e) => setFull_name(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="home__btn" >
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}
