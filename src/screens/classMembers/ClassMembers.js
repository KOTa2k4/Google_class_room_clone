import { useState } from "react";
import "./ClassMembers.css";

function ClassMembers() {
    const [members, setMembers] = useState([]);
    const [className, setClassName] = useState("");

    return (
        <div className="classMembers">
            <h2>Danh sách thành viên lớp: {className}</h2>
            {members.length === 0 ? (
                <p>Chưa có thành viên nào.</p>
            ) : (
                <div className="membersList">
                    {members.map((m) => (
                        <div key={m.uid} className="memberCard">
                            <img src={m.photo} alt={m.name} />
                            <p>{m.name}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ClassMembers;
