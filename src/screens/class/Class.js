import { IconButton } from "@mui/material";
import { SendOutlined } from "@mui/icons-material";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate, useParams } from "react-router-dom";
import Announcement from "../../components/announcement/Announcement";
import { auth, db } from "../../firebase";
import "./Class.css";

import {
    doc,
    getDoc,
    onSnapshot,
    updateDoc,
} from "firebase/firestore";

function Class({ setCurrentClass }) {
    const [classData, setClassData] = useState({});
    const [announcementContent, setAnnouncementContent] = useState("");
    const [posts, setPosts] = useState([]);
    const [user, loading] = useAuthState(auth);
    const { id } = useParams();
    const navigate = useNavigate();

    // Cập nhật posts khi classData thay đổi
    useEffect(() => {
        let reversedArray = [...(classData?.posts || [])].reverse();
        setPosts(reversedArray);
    }, [classData]);

    // Tạo bài post mới
    const createPost = async () => {
        try {
            const classRef = doc(db, "classes", id);
            const classSnap = await getDoc(classRef);

            if (classSnap.exists()) {
                let tempPosts = classSnap.data().posts || [];
                tempPosts.push({
                    authorId: user.uid,
                    content: announcementContent,
                    date: moment().format("MMM Do YY"),
                    image: user.photoURL,
                    name: user.displayName,
                });

                await updateDoc(classRef, { posts: tempPosts });
                setAnnouncementContent(""); // clear input
            }
        } catch (error) {
            console.error(error);
            alert("There was an error posting the announcement, please try again!");
        }
    };

    // Lắng nghe thay đổi class data
    useEffect(() => {
        const classRef = doc(db, "classes", id);
        const unsubscribe = onSnapshot(classRef, (snapshot) => {
            if (!snapshot.exists()) {
                navigate("/", { replace: true });
                return;
            }
            setClassData(snapshot.data());
            if (setCurrentClass) setCurrentClass({ id, ...snapshot.data() }); // truyền lên Navbar
        });
        return () => unsubscribe();
    }, [id, navigate]);

    // Kiểm tra login
    useEffect(() => {
        if (loading) return;
        if (!user) navigate("/", { replace: true });
    }, [loading, user, navigate]);

    return (
        <div className="class">
            <div className="class__nameBox">
                <div className="class__name">{classData?.name}</div>
                <div className="class__id">ID: {id}</div> {/* Hiển thị ID */}
            </div>

            <div className="class__announce">
                <img src={user?.photoURL} alt="My avatar" />
                <input
                    type="text"
                    value={announcementContent}
                    onChange={(e) => setAnnouncementContent(e.target.value)}
                    placeholder="Announce something to your class"
                />
                <IconButton onClick={createPost}>
                    <SendOutlined />
                </IconButton>
            </div>

            {posts?.map((post, idx) => (
                <Announcement
                    key={idx}
                    authorId={post.authorId}
                    content={post.content}
                    date={post.date}
                    image={post.image}
                    name={post.name}
                />
            ))}
        </div>
    );
}

export default Class;
