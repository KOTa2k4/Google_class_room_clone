import axios from "axios";
import { login } from "../../context/authContext/apiCalls";
import { AuthContext } from "../../context/authContext/AuthContext";
import "./Login.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Home() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { dispatch } = useContext(AuthContext)
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        login({ email, password }, dispatch)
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
                        Login
                    </button>
                </form>

                <div className="home__divider">OR</div>

                <button className="home__googleBtn" onClick={() => navigate("/register")}>
                    Register
                </button>
            </div>
        </div>
    );
}
