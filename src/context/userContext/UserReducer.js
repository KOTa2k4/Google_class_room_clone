const UserReducer = (state, action) => {
    switch (action.type) {

        case "UPLOAD_USER_START":
            return {
                ...state,
                isFetching: true,
                error: false,
            };
        case "UPLOAD_USER_SUCCESS":
            return {
                users: state.users.map(
                    (user) => user._id === action.payload._id && action.payload
                ),
                isFetching: false,
                error: false,
            };
        case "UPLOAD_USER_FAILURE":
            return {
                ...state,
                isFetching: false,
                error: true,
            };

        default:
            return { ...state };
    }
};

export default UserReducer;
