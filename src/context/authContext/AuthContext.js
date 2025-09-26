import AuthReducer from "./AuthReducer";
import { createContext, useEffect } from "react";
import { useReducer } from "react"

const INITIAL_STATE = {
    user: JSON.parse(localStorage.getItem("user")) || null,
    isFetching: false, // Trạng thái đăng nhập
    error: false, //Trạng thái lỗi
};

export const AuthContext = createContext(INITIAL_STATE);

export const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);// cập nhật trạng thái

    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(state.user))
    }, [state.user])

    return <AuthContext.Provider value={{
        user: state.user,
        isFetching: state.isFetching,
        error: state.error,
        dispatch,

    }}
    >{children}
    </AuthContext.Provider>;

}