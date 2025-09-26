import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, onSnapshot, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../firebase";
import "./ClassQuiz.css";

function ClassQuiz() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user] = useAuthState(auth);
    const [quizList, setQuizList] = useState([]);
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
            setQuizList(data.quiz || []);
        });

        return () => unsubscribe();
    }, [id, navigate]);

    const postQuestion = async () => {
        if (!newQuestion.trim()) return;
        try {
            const classRef = doc(db, "classes", id);
            await updateDoc(classRef, {
                quiz: arrayUnion({
                    uid: user.uid,
                    name: user.displayName,
                    content: newQuestion,
                    date: new Date().toISOString(),
                    answers: []
                }),
            });
            setNewQuestion("");
        } catch (err) {
            console.error(err);
            alert("Có lỗi khi thêm câu hỏi!");
        }
    };

    const postAnswer = async (questionIndex, answer) => {
        if (!answer.trim()) return;
        try {
            const classRef = doc(db, "classes", id);
            const question = quizList[questionIndex];
            await updateDoc(classRef, {
                [`quiz.${questionIndex}.answers`]: arrayUnion({
                    uid: user.uid,
                    name: user.displayName,
                    content: answer,
                    date: new Date().toISOString()
                }),
            });
        } catch (err) {
            console.error(err);
            alert("Có lỗi khi đăng trả lời!");
        }
    };

    return (
        <div className="classQuiz">
            <h2>Quiz lớp: {className}</h2>

            <div className="quizInput">
                <input
                    type="text"
                    placeholder="Thêm câu hỏi..."
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                />
                <button onClick={postQuestion}>Đăng</button>
            </div>

            <div className="quizList">
                {quizList.length === 0 ? (
                    <p>Chưa có câu hỏi nào.</p>
                ) : (
                    quizList
                        .slice()
                        .reverse()
                        .map((q, idx) => (
                            <div key={idx} className="quizCard">
                                <p className="question"><strong>{q.name}:</strong> {q.content}</p>
                                <div className="answersList">
                                    {q.answers && q.answers.length > 0 ? (
                                        q.answers.map((a, i) => (
                                            <div key={i} className="answerCard">
                                                <strong>{a.name}:</strong> {a.content}
                                            </div>
                                        ))
                                    ) : (
                                        <p>Chưa có trả lời nào.</p>
                                    )}
                                    <div className="answerInput">
                                        <input
                                            type="text"
                                            placeholder="Trả lời..."
                                            onKeyDown={e => {
                                                if (e.key === "Enter") {
                                                    postAnswer(quizList.length - 1 - idx, e.target.value);
                                                    e.target.value = "";
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))
                )}
            </div>
        </div>
    );
}

export default ClassQuiz;
