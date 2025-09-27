import { IconButton } from "@mui/material";
import { SendOutlined } from "@mui/icons-material";
import { useState } from "react";
import Announcement from "../../components/announcement/Announcement";
import "./Class.css";

function Class({ setCurrentClass }) {
    const [classData, setClassData] = useState({});
    const [announcementContent, setAnnouncementContent] = useState("");
    const [posts, setPosts] = useState([]);

    return (
        <div className="class">
            <div className="class__nameBox">
                <div className="class__name">{classData?.name}</div>
                <div className="class__id">ID: { }</div> {/* Hiển thị ID */}
            </div>

            <div className="class__announce">
                <img alt="My avatar" />
                <input
                    type="text"
                    value={announcementContent}
                    onChange={(e) => setAnnouncementContent(e.target.value)}
                    placeholder="Announce something to your class"
                />
                <IconButton >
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
