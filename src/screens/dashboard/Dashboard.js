import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebase";
import { useNavigate } from "react-router-dom";
import ClassCard from "../../components/classcard/ClassCard";
import { collection, query, where, onSnapshot } from "firebase/firestore";

function Dashboard() {
    const [user, loading, error] = useAuthState(auth);
    const [classes, setClasses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (loading) return;
        if (!user) navigate("/", { replace: true });
    }, [user, loading, navigate]);

    useEffect(() => {
        if (loading || !user) return;
        const q = query(collection(db, "users"), where("uid", "==", user.uid));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setClasses(snapshot.docs[0]?.data()?.enrolledClassrooms || []);
        });
        return () => unsubscribe();
    }, [user, loading]);

    return (
        <div className="dashboard">
            {classes?.length === 0 ? (
                <div className="dashboard__404">
                    No classes found! Join or create one!
                </div>
            ) : (
                <div className="dashboard__classContainer">
                    {classes.map((individualClass) => (
                        <ClassCard
                            key={individualClass.id}
                            creatorName={individualClass.creatorName}
                            creatorPhoto={individualClass.creatorPhoto}
                            name={individualClass.name}
                            id={individualClass.id}
                            style={{ marginRight: 30, marginBottom: 30 }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;
