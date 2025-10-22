import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1 className="dashboard-title">Welcome to the Dashboard</h1>
                <p className="dashboard-text">This is a protected route.</p>
                <div className="dashboard-stats">
                    <div className="stat-box">
                        <h3>150+</h3>
                        <p>Active Users</p>
                    </div>
                    <div className="stat-box">
                        <h3>25</h3>
                        <p>New Messages</p>
                    </div>
                    <div className="stat-box">
                        <h3>98%</h3>
                        <p>Percent</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
