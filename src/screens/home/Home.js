import "./Home.css";
import { signInWithGoogle, auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { useContext, useEffect, useState } from "react";
import { useRecoilState } from "recoil";
import { userAtom } from "../../utils/atoms"

export default function Home() {
    const [user, loading, error] = useAuthState(auth);
    const navigate = useNavigate();
    //const { user } = useContext(AuthContext);

    // State form
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("")


    useEffect(() => {
        if (loading) return;
        if (user) navigate(`/dashboard`);
    }, [loading, user]);

    const handleEmailLogin = async (e) => {
        e.preventDefault();

    };

    return (
        <div className="home">
            <div className="home__container">
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/5/59/Google_Classroom_Logo.png"
                    alt="Google Classroom"
                    className="home__image"
                />

                <form className="home__form" >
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
                    <button type="submit" className="home__btn">
                        Login
                    </button>
                </form>

                <div className="home__divider">OR</div>

                <button className="home__googleBtn" onClick={signInWithGoogle}>
                    Login with Google
                </button>

                {error && <p className="home__error">{error.message}</p>}


            </div>
        </div>
    );
}
