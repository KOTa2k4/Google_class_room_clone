import { useState } from "react";
import "./ClassQuiz.css";

function ClassQuiz() {
    const [quizList, setQuizList] = useState([]);
    const [className, setClassName] = useState("");
    const [newQuestion, setNewQuestion] = useState("");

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
                <button >Đăng</button>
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
