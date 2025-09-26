import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, onSnapshot, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../firebase";
import "./ClassQA.css";

function ClassQA() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user] = useAuthState(auth);
    const [questions, setQuestions] = useState([]);
    const [className, setClassName] = useState("");
    const [newQuestion, setNewQuestion] = useState("");

    useEffect(() => {
        const classRef = doc(db, "classes", id);
        const unsubscribe = onSnapshot(classRef, (snapshot) => {
            if (!snapshot.exists()) {
                navigate("/", { replace: true });
                return;
            }
            const data = snapshot.data();
            setClassName(data.name);
            setQuestions(data.QA || []);
        });

        return () => unsubscribe();
    }, [id, navigate]);

    const postQuestion = async () => {
        if (!newQuestion.trim()) return;
        try {
            const classRef = doc(db, "classes", id);
            await updateDoc(classRef, {
                QA: arrayUnion({
                    uid: user.uid,
                    name: user.displayName,
                    photo: user.photoURL,
                    content: newQuestion,
                    date: new Date().toISOString(),
                }),
            });
            setNewQuestion("");
        } catch (err) {
            console.error(err);
            alert("Có lỗi khi đăng câu hỏi!");
        }
    };

    return (
        <div className="classQA">
            <h2>Q&A lớp: {className}</h2>

            <div className="qaInput">
                <input
                    type="text"
                    placeholder="Đặt câu hỏi..."
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                />
                <button onClick={postQuestion}>Đăng</button>
            </div>

            <div className="questionsList">
                {questions.length === 0 ? (
                    <p>Chưa có câu hỏi nào.</p>
                ) : (
                    questions
                        .slice()
                        .reverse()
                        .map((q, idx) => (
                            <div key={idx} className="questionCard">
                                <img src={q.photo} alt={q.name} />
                                <div className="questionContent">
                                    <p className="author">{q.name}</p>
                                    <p>{q.content}</p>
                                    <span className="date">
                                        {new Date(q.date).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        ))
                )}
            </div>
        </div>
    );
}

export default ClassQA;
