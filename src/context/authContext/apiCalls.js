import axios from "axios"
import { loginFailure, loginStart, loginSuccess } from "./AuthAction"

export const login = async (user, dispatch) => {
    dispatch(loginStart());
    try {
        const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/v1/auth/login`, user);
        console.log(res)
        dispatch(loginSuccess(res.data))
    } catch (err) {
        dispatch(loginFailure())
    }
}

export const register = async (user) => {
    try {
        const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/v1/auth/register`, user);
    } catch (err) {
        console.log(err)
    }
}

export const logout = async () => {
    try {
        const res = await axios.delete(`${process.env.REACT_APP_API_URL}/api/v1/auth/logout`);
    } catch (err) {
        console.log(err)
    }
}