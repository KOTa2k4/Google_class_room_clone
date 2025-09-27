import { Avatar, IconButton, MenuItem, Menu } from "@mui/material";
import { Add, Apps, Menu as MenuIcon, Group, Feed, QuestionAnswer, Quiz } from "@mui/icons-material";
import { useContext, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import "./Navbar.css";
import CreateClass from "../creatClass/CreatClass";
import JoinClass from "../joinClass/JoinClass";
import { AuthContext } from "../../context/authContext/AuthContext";
import { logout } from "../../context/authContext/AuthAction";

function Navbar({ currentClass }) {
    const { user } = useContext(AuthContext);
    const [anchorEl, setAnchorEl] = useState(null);
    const [classMenuAnchor, setClassMenuAnchor] = useState(null);
    const { dispatch } = useContext(AuthContext)

    const location = useLocation();
    const navigate = useNavigate();

    const isInClass = location.pathname.startsWith("/class/") && currentClass;

    // Menu chính (+)
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    // Menu class khi đang ở trong lớp
    const handleClassMenuClick = (event) => {
        setClassMenuAnchor(event.currentTarget);
    };
    const handleClassMenuClose = () => {
        setClassMenuAnchor(null);
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    }

    return (
        <>
            <CreateClass />
            <JoinClass />
            <nav className="navbar">
                <div className="navbar__left">
                    <IconButton>
                        <MenuIcon />
                    </IconButton>
                    <span className="navbar__logo" onClick={() => {
                        navigate(`/dashboard`);

                    }}>AIcademy</span>
                </div>

                <div className="navbar__right">
                    {/* Menu Create / Join */}
                    <IconButton
                        aria-controls="main-menu"
                        aria-haspopup="true"
                        onClick={handleClick}
                    >
                        <Add />
                    </IconButton>

                    <Menu
                        id="main-menu"
                        anchorEl={anchorEl}
                        keepMounted
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                    >
                        <MenuItem
                            onClick={() => {
                                //setCreateOpened(true);
                                handleClose();
                            }}
                        >
                            Create Class
                        </MenuItem>
                        <MenuItem
                            onClick={() => {
                                //setJoinOpened(true);
                                handleClose();
                            }}
                        >
                            Join Class
                        </MenuItem>
                    </Menu>

                    {/* Menu Class nếu đang ở trong lớp */}
                    {isInClass && (
                        <>
                            <IconButton onClick={handleClassMenuClick}>
                                <Apps />
                            </IconButton>
                            <Menu
                                id="class-menu"
                                anchorEl={classMenuAnchor}
                                keepMounted
                                open={Boolean(classMenuAnchor)}
                                onClose={handleClassMenuClose}
                            >
                                <MenuItem
                                    onClick={() => {
                                        navigate(`/class/${currentClass.id}`);
                                        handleClassMenuClose();
                                    }}
                                >
                                    <Feed style={{ marginRight: 8 }} /> Bảng tin
                                </MenuItem>
                                <MenuItem
                                    onClick={() => {
                                        navigate(`/class/${currentClass.id}/members`);
                                        handleClassMenuClose();
                                    }}
                                >
                                    <Group style={{ marginRight: 8 }} /> Mọi người
                                </MenuItem>
                                <MenuItem
                                    onClick={() => {
                                        navigate(`/class/${currentClass.id}/Q&A`);
                                        handleClassMenuClose();
                                    }}
                                >
                                    <QuestionAnswer style={{ marginRight: 8 }} /> Q&A
                                </MenuItem>

                                <MenuItem
                                    onClick={() => {
                                        navigate(`/class/${currentClass.id}/quiz`);
                                        handleClassMenuClose();
                                    }}
                                >
                                    <Quiz style={{ marginRight: 8 }} /> Quiz
                                </MenuItem>

                            </Menu>
                        </>
                    )}

                    {/* Avatar Logout */}
                    <IconButton onClick={handleLogout} >
                        <Avatar src={user?.photoURL} />
                    </IconButton>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
