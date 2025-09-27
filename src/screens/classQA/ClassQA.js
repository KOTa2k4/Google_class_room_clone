import React, { useEffect, useState } from "react";
import "./ClassQA.css";

function ClassQA() {
    const [questions, setQuestions] = useState([]);
    const [className, setClassName] = useState("");
    const [newQuestion, setNewQuestion] = useState("");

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
                <button >Đăng</button>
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
