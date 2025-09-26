import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import "./ClassMembers.css";

function ClassMembers() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [className, setClassName] = useState("");

    useEffect(() => {
        const classRef = doc(db, "classes", id);
        const unsubscribe = onSnapshot(classRef, (snapshot) => {
            if (!snapshot.exists()) {
                navigate("/", { replace: true });
                return;
            }
            const data = snapshot.data();
            setClassName(data.name);
            setMembers(data.members || []);
        });

        return () => unsubscribe();
    }, [id, navigate]);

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
