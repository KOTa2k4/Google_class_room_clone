import AuthReducer from "./AuthReducer";
import { createContext, useEffect } from "react";
import { useReducer } from "react"

let user = null;
const storedUser = localStorage.getItem("user");
if (storedUser) {
    try {
        user = JSON.parse(storedUser);
    } catch (err) {
        console.error("Failed to parse user from localStorage:", err);
    }
}

const INITIAL_STATE = {
    user: user,
    isFetching: false,
    error: false,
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