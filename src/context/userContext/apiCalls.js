import axios from "axios";
import {
    updateUserFailure,
    updateUserStart,
    updateUserSuccess,
} from "./UserActions";

//update
export const updateUser = async (id, updatedUser, dispatch) => {
    dispatch(updateUserStart());
    //${process.env.REACT_APP_API_URL}/api/
    try {
        const user = JSON.parse(localStorage.getItem("user"));
        const res = await axios.put(`${process.env.REACT_APP_API_URL}/api/users/${id}`, updatedUser, {
            headers: {
                token: `Bearer ${user?.accessToken}`,
            },
        });
        console.log(res.data)
        dispatch(updateUserSuccess(res.data));
        alert(`cap nhat thanh cong`)
    } catch (err) {
        dispatch(updateUserFailure());
    }
};


