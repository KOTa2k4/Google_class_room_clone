import axios from "axios"
import { loginFailure, loginStart, loginSuccess } from "./AuthAction"

export const login = async (user, dispatch) => {
    dispatch(loginStart());
    //${process.env.REACT_APP_API_URL}/api/
    try {
        const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, user);
        dispatch(loginSuccess(res.data))
    } catch (err) {
        dispatch(loginFailure())
    }
}