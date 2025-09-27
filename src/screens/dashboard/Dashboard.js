import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import ClassCard from "../../components/classcard/ClassCard";

function Dashboard() {
    const [classes, setClasses] = useState([]);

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
